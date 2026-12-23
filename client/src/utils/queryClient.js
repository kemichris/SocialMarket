import { QueryClient } from '@tanstack/react-query';
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 30 * 1000,
            gcTime: 24 * 60 * 60 * 1000,
            retry: 1,
            refetchOnWindowFocus: true,
            refetchOnReconnect: true,
        },
    },
});
export const persister = createAsyncStoragePersister({
    storage: {
        getItem: (key) => Promise.resolve(sessionStorage.getItem(key)),
        setItem: (key, value) => Promise.resolve(sessionStorage.setItem(key, value)),
        removeItem: (key) => Promise.resolve(sessionStorage.removeItem(key)),
    },
    key: 'numly-query-cache',
});
export const persistOptions = {
    persister,
    maxAge: 24 * 60 * 60 * 1000,
    buster: 'numly-v1',
    dehydrateOptions: {
        shouldDehydrateQuery: (query) => query.state.status === 'success' &&
            query.queryKey[0] === 'user-dashboard',
    },
};
export const clearUserCache = async () => {
    queryClient.clear();
    await persister.removeClient();
};
