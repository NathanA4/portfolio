/** Resolve a file in /public against the deploy base path (e.g. /portfolio/). */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

export const RESUME_PDF = asset("Natnael_Kebere_Resume.pdf");
