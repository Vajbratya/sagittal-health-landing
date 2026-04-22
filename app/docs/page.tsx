import { StandardPage } from "@/components/site";

export default function DocsPage() {
  return (
    <StandardPage
      eyebrow="Docs"
      title="Documentação para operadores, times técnicos e parceiros."
      lede="A documentação da sagittal.health organiza implantação, integração e operação contínua para ambientes clínicos com exigência real de governança."
      sections={[
        {
          title: "Implantação",
          body: "Escopo de piloto, mapeamento de fluxo, validação clínica e critérios de produção.",
        },
        {
          title: "Integrações",
          body: "PACS, RIS, DICOMweb, HL7/FHIR, identidade, storage e pontos de extensão via API.",
        },
        {
          title: "Operação",
          body: "Templates, permissões, auditoria, comunicação crítica e métricas de adoção.",
        },
      ]}
    />
  );
}
