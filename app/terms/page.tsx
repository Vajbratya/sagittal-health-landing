import { StandardPage } from "@/components/site";

export default function TermsPage() {
  return (
    <StandardPage
      eyebrow="Termos"
      title="Termos para uso da sagittal.health."
      lede="O uso da plataforma depende de escopo contratado, regras de implantação e política operacional definida entre a organização e a equipe da laudos.ai."
      sections={[
        {
          title: "Uso da plataforma",
          body: "A sagittal.health deve ser utilizada dentro do escopo acordado para operação, avaliação e produção em ambientes clínicos ou enterprise.",
        },
        {
          title: "Responsabilidades",
          body: "Cada organização mantém responsabilidade sobre sua governança interna, revisão clínica e critérios de uso.",
        },
        {
          title: "Contato contratual",
          body: "Para termos específicos de contratação, implantação ou política operacional, fale com enterprise@laudos.ai.",
        },
      ]}
    />
  );
}
