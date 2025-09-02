/// <reference types="vite/types/importMeta.d.ts" />

interface ImportMetaEnv {
    readonly VITE_STOCK_HUB: string;
  }
  
  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }