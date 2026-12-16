
interface AppConfig {
    API_BASE_URL: string;
}

const config: AppConfig = {
    API_BASE_URL: import.meta.env.VITE_API_URL,
};

export default config;
