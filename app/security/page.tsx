import { StandardPage } from "@/components/site";

export default function SecurityPage() {
  return (
    <StandardPage
      eyebrow="Segurança"
      title="Segurança e privacidade por princípio."
      lede="A sagittal.health nasce com trilhas de auditoria, controle de acesso e desenho orientado à privacidade para ambientes clínicos e enterprise."
      sections={[
        {
          title: "Segurança operacional",
          body: "Cada evento importante pode ser rastreado, revisado e correlacionado ao caso correspondente.",
          bullets: ["Eventos auditáveis", "Acesso controlado", "Histórico verificável"],
        },
        {
          title: "Privacidade em primeiro lugar",
          body: "Dados, permissões e evidência operacional seguem uma arquitetura compatível com ambientes que exigem rigor regulatório.",
          bullets: ["LGPD", "HIPAA", "Criptografia ponta a ponta"],
        },
        {
          title: "Implantação sob medida",
          body: "A plataforma pode se adaptar a requisitos de organização, infraestrutura e políticas de cada operação.",
        },
      ]}
    />
  );
}
