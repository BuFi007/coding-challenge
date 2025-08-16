import { GoCardLessProvider } from '../../providers/gocardless/gocardless-provider';
import { PlaidProvider } from '../../providers/plaid/plaid-provider';
import { TellerProvider } from '../../providers/teller/teller-provider';
import type { ProviderParams } from '../../providers/types';
import type { R2Bucket } from '@cloudflare/workers-types';

export const excludedInstitutions = [
  'ins_56', // Chase - Plaid
];

export async function getInstitutions(
  params: Omit<ProviderParams & { countryCode: string; storage: R2Bucket }, 'provider'>
) {
  const { countryCode } = params;
  console.log('utils.getInstitutions called with countryCode:', countryCode);
  console.log('utils.getInstitutions params:', {
    hasEnvs: !!params.envs,
    plaidClientId: params.envs?.PLAID_CLIENT_ID ? 'Exists' : 'Missing',
    plaidSecret: params.envs?.PLAID_SECRET ? 'Exists' : 'Missing',
    plaidEnvironment: params.envs?.PLAID_ENVIRONMENT || 'Not set',
  });

  const gocardless = new GoCardLessProvider(params);
  const teller = new TellerProvider(params);
  const plaid = new PlaidProvider(params);

  try {
    console.log('utils.getInstitutions calling providers...');
    const result = await Promise.all([
      teller.getInstitutions().catch(error => {
        console.error('Error in teller.getInstitutions:', error);
        return [];
      }),
      gocardless.getInstitutions({ countryCode }).catch(error => {
        console.error('Error in gocardless.getInstitutions:', error);
        return [];
      }),
      plaid.getInstitutions({ countryCode }).catch(error => {
        console.error('Error in plaid.getInstitutions:', error);
        return [];
      }),
    ]);

    console.log('utils.getInstitutions results:', {
      tellerCount: result[0]?.length || 0,
      gocardlessCount: result[1]?.length || 0,
      plaidCount: result[2]?.length || 0,
    });

    return result.flat();
  } catch (error) {
    console.error('Error in utils.getInstitutions:', error);
    throw error;
  }
}
