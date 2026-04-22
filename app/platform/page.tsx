import { StandardPage } from "@/components/site";

export default function PlatformPage() {
  return (
    <StandardPage
      eyebrow="Plataforma"
      title="Uma camada operacional para a radiologia moderna."
      lede="A sagittal.health organiza decisão, laudo, comunicação crítica e governança na mesma superfície para reduzir atrito sem desmontar a infraestrutura já existente."
      sections={[
        {
          title: "Da leitura ao laudo",
          body: "A plataforma conecta interpretação, estruturação do laudo e fluxo operacional sem jogar o time em múltiplos sistemas desconectados.",
          bullets: ["Captação assistida", "Worklist contextual", "Laudo estruturado"],
        },
        {
          title: "Comunicação crítica com prova",
          body: "Quando um achado muda a próxima decisão clínica, a trilha de comunicação fica anexada ao caso, com responsável, horário e evidência operacional.",
          bullets: ["Alertas escaláveis", "Registro imutável", "Visibilidade por organização"],
        },
        {
          title: "Governança que acompanha o ritmo clínico",
          body: "Permissões, templates, auditoria e integração são tratados como partes do fluxo, não como apêndices administrativos.",
        },
      ]}
    />
  );
}
