import { StandardPage } from "@/components/site";

export default function ContactPage() {
  return (
    <StandardPage
      eyebrow="Contato"
      title="Converse com a equipe por trás da sagittal.health."
      lede="Se você quer avaliar piloto, integração, segurança ou rollout em ambiente real, o melhor caminho é falar com a equipe da laudos.ai."
      sections={[
        {
          title: "Piloto",
          body: "Abrimos pilotos para equipes que precisam provar ganho operacional e segurança de rollout.",
          bullets: ["Escopo guiado", "Critérios de validação", "Plano de produção"],
        },
        {
          title: "Contato direto",
          body: "Fale com a equipe em enterprise@laudos.ai para discutir operação, integração e próximos passos.",
        },
        {
          title: "Ambientes complexos",
          body: "Hospitais, grupos multiunidade, telerradiologia e fluxos enterprise recebem desenho de implantação compatível com sua realidade.",
        },
      ]}
    />
  );
}
