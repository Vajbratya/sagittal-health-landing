import { StandardPage } from "@/components/site";

export default function PrivacyPage() {
  return (
    <StandardPage
      eyebrow="Privacidade"
      title="Privacidade tratada como parte da operação."
      lede="A sagittal.health foi desenhada para minimizar exposição, controlar acesso e manter rastreabilidade compatível com ambientes que lidam com informação clínica sensível."
      sections={[
        {
          title: "Coleta e uso",
          body: "Os dados utilizados pela plataforma são processados para viabilizar fluxo operacional, auditoria e comunicação crítica com o menor escopo necessário.",
        },
        {
          title: "Acesso e retenção",
          body: "Permissões, retenção e visualização seguem política definida pela organização e pelo ambiente de implantação.",
        },
        {
          title: "Solicitações",
          body: "Para dúvidas sobre privacidade e governança de dados, entre em contato pelo canal enterprise@laudos.ai.",
        },
      ]}
    />
  );
}
