import { GoCardLessApi } from '@/providers/gocardless/gocardless-api';
import { PlaidApi } from '@/providers/plaid/plaid-api';
import { PluggyApi } from '@/providers/pluggy/pluggy-api';
import { getFileExtension, getLogoURL } from '@/utils/logo';
import { getPopularity, getTellerData, matchLogoURL, slugify } from './utils';

export async function getGoCardLessInstitutions() {
  console.log('Obteniendo instituciones de GoCardLess...');
  const provider = new GoCardLessApi({
    envs: {
      GOCARDLESS_SECRET_ID: process.env.GOCARDLESS_SECRET_ID!,
      GOCARDLESS_SECRET_KEY: process.env.GOCARDLESS_SECRET_KEY!,
    },
  } as any);

  const data = await provider.getInstitutions();

  return data.map(institution => {
    const ext = getFileExtension(institution.logo);

    return {
      id: institution.id,
      name: institution.name,
      logo: getLogoURL(institution.id, ext),
      countries: institution.countries || ['GB'],
      available_history: institution.transaction_total_days,
      popularity: getPopularity(institution.id),
      provider: 'gocardless',
    };
  });
}

export async function getTellerInstitutions() {
  console.log('Obteniendo instituciones de Teller...');
  try {
    const data = await getTellerData();
    console.log(`Teller devolvió ${data.length} instituciones`);

    const institutions = data.map(institution => ({
      id: institution.id,
      name: institution.name,
      logo: getLogoURL(institution.id),
      countries: ['US'], // Teller solo opera en USA
      popularity: getPopularity(institution.id) ?? 10, // Make Teller higher priority
      provider: 'teller',
    }));

    console.log('Instituciones de Teller procesadas:', institutions.length);
    return institutions;
  } catch (error) {
    console.error('Error obteniendo instituciones de Teller:', error);
    return [];
  }
}

export async function getPlaidInstitutions() {
  console.log('Obteniendo instituciones de Plaid...');
  const provider = new PlaidApi({
    envs: {
      PLAID_CLIENT_ID: process.env.PLAID_CLIENT_ID!,
      PLAID_SECRET: process.env.PLAID_SECRET!,
      PLAID_ENVIRONMENT: process.env.PLAID_ENVIRONMENT || 'sand',
    },
  } as any);

  const data = await provider.getInstitutions();

  return data.map(institution => {
    return {
      id: institution.institution_id,
      name: institution.name,
      logo: institution.logo
        ? getLogoURL(institution.institution_id)
        : matchLogoURL(institution.institution_id),
      countries: institution.country_codes || ['US'],
      popularity: getPopularity(institution.institution_id),
      provider: 'plaid',
    };
  });
}

export async function getPluggyInstitutions() {
  console.log('Obteniendo instituciones de Pluggy...');
  try {
    if (!process.env.PLUGGY_CLIENT_ID || !process.env.PLUGGY_SECRET) {
      console.warn('Credenciales de Pluggy no configuradas');
      return [];
    }

    const provider = new PluggyApi({
      envs: {
        PLUGGY_CLIENT_ID: process.env.PLUGGY_CLIENT_ID,
        PLUGGY_SECRET: process.env.PLUGGY_SECRET,
      },
    } as any);

    const data = await provider.getInstitutions({
      countries: ['BR'],
    });

    console.log(`Pluggy devolvió ${data.results.length} instituciones`);

    const institutions = data.results.map(institution => {
      const extension = getFileExtension(institution.imageUrl || '');

      return {
        id: institution.id?.toString() || '',
        name: institution.name || '',
        logo: getLogoURL(slugify(institution.name || ''), extension),
        countries: ['BR'], // Pluggy solo opera en Brasil por ahora
        popularity: getPopularity(institution.id?.toString() || ''),
        provider: 'pluggy' as const,
      };
    });

    console.log('Instituciones de Pluggy procesadas:', institutions.length);
    return institutions;
  } catch (error) {
    console.error('Error obteniendo instituciones de Pluggy:', error);
    return [];
  }
}

export async function getInstitutions() {
  console.log('Iniciando obtención de instituciones de todos los proveedores...');

  const results = await Promise.allSettled([
    getGoCardLessInstitutions().catch(error => {
      console.error('Error en GoCardLess:', error);
      return [];
    }),
    getTellerInstitutions().catch(error => {
      console.error('Error en Teller:', error);
      return [];
    }),
    getPlaidInstitutions().catch(error => {
      console.error('Error en Plaid:', error);
      return [];
    }),
    getPluggyInstitutions().catch(error => {
      console.error('Error en Pluggy:', error);
      return [];
    }),
  ]);

  let allInstitutions: any[] = [];

  results.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      const provider = ['gocardless', 'teller', 'plaid', 'pluggy'][index];
      console.log(
        `Éxito obteniendo instituciones de ${provider}: ${result.value.length} instituciones`
      );

      const validInstitutions = result.value.filter(inst => {
        if (!inst.countries || inst.countries.length === 0) {
          console.warn(`Institución sin países encontrada:`, {
            provider,
            id: inst.id,
            name: inst.name,
          });
          return false;
        }
        return true;
      });

      allInstitutions = [...allInstitutions, ...validInstitutions];
    } else {
      const provider = ['gocardless', 'teller', 'plaid', 'pluggy'][index];
      console.error(`Error obteniendo instituciones de ${provider}:`, result.reason);
    }
  });

  const uniqueInstitutions = allInstitutions.filter(
    (institution, index, self) =>
      index ===
      self.findIndex(t => t.name === institution.name && t.provider === institution.provider)
  );

  console.log('Resumen final:');
  console.log(`Total de instituciones: ${uniqueInstitutions.length}`);
  console.log(
    'Distribución por proveedor:',
    uniqueInstitutions.reduce(
      (acc, inst) => {
        acc[inst.provider] = (acc[inst.provider] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    )
  );
  console.log(
    'Distribución por país:',
    uniqueInstitutions.reduce(
      (acc, inst) => {
        inst.countries.forEach((country: string) => {
          acc[country] = (acc[country] || 0) + 1;
        });
        return acc;
      },
      {} as Record<string, number>
    )
  );

  return uniqueInstitutions;
}

// async function getInstitutionsDirect(countryCodes: CountryCode[]) {
//   console.log('getInstitutionsDirect called with countries:', countryCodes);

//   // Plaid solo soporta estos países
//   const PLAID_SUPPORTED_COUNTRIES = ['US', 'CA', 'GB', 'FR', 'ES', 'IE', 'NL', 'DE'];

//   const validCountryCodes = countryCodes.filter(code =>
//     PLAID_SUPPORTED_COUNTRIES.includes(code as string)
//   );

//   console.log('Países válidos para Plaid:', validCountryCodes);

//   if (validCountryCodes.length === 0) {
//     console.warn(
//       `País(es) ${countryCodes.join(', ')} no soportado(s) por Plaid. Países soportados: ${PLAID_SUPPORTED_COUNTRIES.join(', ')}`
//     );
//     return [];
//   }

//   let environment = 'sandbox';
//   try {
//     if (
//       this.#client &&
//       (this.#client as any).configuration &&
//       (this.#client as any).configuration.basePath
//     ) {
//       environment = (this.#client as any).configuration.basePath.includes('sandbox')
//         ? 'sandbox'
//         : 'production';
//     } else if (this.#clientId.includes('sandbox') || this.#clientSecret.includes('sandbox')) {
//       environment = 'sandbox';
//     } else if (
//       this.#clientId.includes('development') ||
//       this.#clientSecret.includes('development')
//     ) {
//       environment = 'development';
//     }
//   } catch (e) {
//     console.warn('Error determining environment, defaulting to sandbox:', e);
//   }

//   const url = `https://${environment}.plaid.com/institutions/get`;
//   console.log('Using Plaid API URL:', url);

//   try {
//     const payload = {
//       client_id: this.#clientId,
//       secret: this.#clientSecret,
//       count: 500,
//       offset: 0,
//       country_codes: validCountryCodes,
//       options: {
//         include_optional_metadata: true,
//         products: ['transactions'],
//       },
//     };

//     console.log('Sending request to Plaid API with payload:', {
//       ...payload,
//       client_id: payload.client_id ? 'Provided' : 'Missing',
//       secret: payload.secret ? 'Provided' : 'Missing',
//     });

//     const response = await fetch(url, {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(payload),
//     });

//     console.log('Plaid API response status:', response.status, response.statusText);

//     if (!response.ok) {
//       const errorText = await response.text();
//       console.error(
//         `Error response from Plaid API: ${response.status} ${response.statusText}`,
//         errorText
//       );
//       throw new Error(`Plaid API error: ${response.status} ${response.statusText}`);
//     }

//     const data = (await response.json()) as {
//       institutions?: Array<{
//         institution_id: string;
//         name: string;
//         logo?: string;
//         country_codes: string[];
//         [key: string]: any;
//       }>;
//       total?: number;
//     };

//     console.log(
//       `Direct fetch got ${data.institutions?.length || 0} institutions, total: ${data.total || 0}`
//     );

//     if (data.institutions && data.institutions.length > 0) {
//       console.log('Sample institution:', data.institutions[0]);
//     } else {
//       console.warn('No institutions returned from Plaid API');
//     }

//     return data.institutions || [];
//   } catch (error) {
//     console.error('Error in PlaidApi.getInstitutionsDirect:', error);
//     throw error;
//   }
// }
