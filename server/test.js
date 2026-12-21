import { getSupplierCredentials } from "./services/supplier.service.js";

const credentials = await getSupplierCredentials(
    '50dbb055-f040-46bc-a2b3-736ab0c0535d'
);

console.log({
    apiKeyRetrieved: Boolean(credentials.apiKey),
    apiSecretRetrieved: Boolean(credentials.apiSecret),
});