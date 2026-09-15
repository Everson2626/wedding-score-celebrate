import { createFileRoute } from "@tanstack/react-router";
import { AdminRanking } from "@/components/AdminRanking";
import { PageHeader } from "@/components/ui-kit";
import { useAppState } from "@/store/appStore";
export const Route=createFileRoute("/admin/ranking")({head:()=>({meta:[{title:"Ranking administrativo — Ana & Léo"},{name:"description",content:"Ranking individual e por média das mesas."},{property:"og:title",content:"Ranking administrativo — Ana & Léo"},{property:"og:description",content:"Classificação atualizada da festa."}]}),component:Page});
function Page(){useAppState();return <div><PageHeader eyebrow="Ao vivo" title="Ranking"/><AdminRanking/></div>}