export type Constellation = "nebula-tech" | "orbita-reservas" | "aurora-creative" | "satellites" | "desktop-apps";
export type ProjectType = "web" | "mobile" | "desktop";

export interface Project {
  id: string;
  name: string;
  taglineES: string;
  taglineEN: string;
  taglinePT?: string;
  taglineFR?: string;
  url: string;
  /** Sitio oficial del producto, distinto al repositorio o a la página de descarga. */
  websiteUrl?: string;
  type: ProjectType;
  tech: string[];
  constellation: Constellation;
  color: string;
  color2: string;
  preview: string;
  feature: string;
  featureEN?: string;
  featurePT?: string;
  featureFR?: string;
  descriptionES?: string;
  descriptionEN?: string;
  descriptionPT?: string;
  descriptionFR?: string;
  highlightsES?: string[];
  highlightsEN?: string[];
  highlightsPT?: string[];
  highlightsFR?: string[];
  screenshot?: string;
  screenshots?: string[];
  downloadUrl?: string;
  uptodownUrl?: string;
  contraUrl?: string;
  purchaseUrl?: string;
  purchasePrice?: string;
  purchaseStore?: string;
  /** Producto propio a la venta en AppSumo */
  appsumoUrl?: string;
  /** Precio de lanzamiento en AppSumo, sin símbolo de moneda (ej: "39") */
  appsumoPrice?: string;
  // legacy aliases for backward compat
  featureHighlight?: string;
  previewColor?: string;
}
