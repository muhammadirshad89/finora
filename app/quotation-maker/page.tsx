import { buildMetadata } from "@/lib/seo/metadata";
import { GeneratorPage } from "@/components/docs/generator-page";
import { generators } from "@/content/generators";

const g = generators.quotation;
export const metadata = buildMetadata({ title: g.title, description: g.description, path: g.path });

export default function Page() { return <GeneratorPage type="quotation" />; }
