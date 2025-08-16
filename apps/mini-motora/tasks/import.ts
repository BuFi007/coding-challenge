import Typesense from 'typesense';
import { getInstitutions } from './get-institutions';
import type { CollectionCreateSchema } from 'typesense/lib/Typesense/Collections';

const typesense = new Typesense.Client({
  nodes: [
    {
      host: process.env.TYPESENSE_ENDPOINT!,
      port: 443,
      protocol: 'https',
    },
  ],
  apiKey: process.env.TYPESENSE_API_KEY!,
  numRetries: 3,
  connectionTimeoutSeconds: 120,
  logLevel: 'debug',
});

const schema = {
  name: 'institutions',
  num_documents: 0,
  fields: [
    {
      name: 'name',
      type: 'string',
      facet: false,
    },
    {
      name: 'countries',
      type: 'string[]',
      facet: true,
      optional: false,
    },
    {
      name: 'provider',
      type: 'string',
      facet: true,
    },
    {
      name: 'popularity',
      type: 'int32',
      facet: false,
    },
    {
      name: 'logo',
      type: 'string',
      facet: false,
      optional: true,
    },
    {
      name: 'available_history',
      type: 'int32',
      facet: false,
      optional: true,
    },
  ],
  default_sorting_field: 'popularity',
};

async function validateDocuments(documents: any[]) {
  const validDocuments = documents.filter(doc => {
    if (!doc.countries || !Array.isArray(doc.countries) || doc.countries.length === 0) {
      console.warn('Documento inválido - sin países:', {
        id: doc.id,
        name: doc.name,
        provider: doc.provider,
        countries: doc.countries,
      });
      return false;
    }
    if (!doc.name || typeof doc.name !== 'string') {
      console.warn('Documento inválido - sin nombre:', {
        id: doc.id,
        provider: doc.provider,
      });
      return false;
    }
    if (!doc.provider) {
      console.warn('Documento inválido - sin proveedor:', {
        id: doc.id,
        name: doc.name,
      });
      return false;
    }
    return true;
  });

  console.log(
    `Validación de documentos: ${validDocuments.length} válidos de ${documents.length} totales`
  );

  // Mostrar distribución por proveedor y país
  const providerStats = validDocuments.reduce(
    (acc, doc) => {
      acc[doc.provider] = (acc[doc.provider] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const countryStats = validDocuments.reduce(
    (acc, doc) => {
      doc.countries.forEach((country: string) => {
        acc[country] = (acc[country] || 0) + 1;
      });
      return acc;
    },
    {} as Record<string, number>
  );

  console.log('Distribución por proveedor:', providerStats);
  console.log('Distribución por país:', countryStats);

  return validDocuments;
}

async function main() {
  try {
    console.log('Obteniendo instituciones...');
    const documents = await getInstitutions();

    console.log(`Se obtuvieron ${documents.length} instituciones sin validar`);

    const validDocuments = await validateDocuments(documents);

    console.log('Eliminando colección anterior...');
    try {
      await typesense.collections('institutions').delete();
    } catch (error) {
      console.log('No existe colección previa o error al eliminar:', error);
    }

    console.log('Creando nueva colección...');
    await typesense.collections().create(schema as CollectionCreateSchema);

    console.log('Importando documentos...');
    const result = await typesense
      .collections('institutions')
      .documents()
      .import(validDocuments, { action: 'upsert' });

    console.log('Importación completada');

    // Analizar resultados de importación
    const importResults = Array.isArray(result) ? result : [result];
    const success = importResults.filter(r => r.success).length;
    const failed = importResults.filter(r => !r.success).length;

    console.log('Resultados de importación:', {
      total: importResults.length,
      success,
      failed,
    });

    if (failed > 0) {
      console.error(
        'Errores de importación:',
        importResults.filter(r => !r.success)
      );
    }
  } catch (error) {
    console.error('Error en el proceso de importación:', error);
    process.exit(1);
  }
}

main();
