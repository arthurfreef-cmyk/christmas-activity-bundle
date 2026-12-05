import { createFileRoute } from '@tanstack/react-router';
import { ChristmasPage } from '@/components/ChristmasPage';
export const Route = createFileRoute('/')({
  head: () => ({meta:[
    {title:'Christmas Kids Activity Bundle | 200 Printable Activities – £9.99'},
    {name:'description',content:'Make Christmas magical with 200 printable activities for children aged 4–10. Colouring, puzzles, crafts and family games. Digital PDF bundle for £9.99.'},
    {property:'og:title',content:'Christmas Kids Activity Bundle | 200 Festive Activities'},
    {property:'og:description',content:'200 printable Christmas activities for ages 4–10. Festive fun at home for just £9.99.'},
    {property:'og:type',content:'website'},
    {name:'twitter:card',content:'summary_large_image'},
  ]}),
  component: ChristmasPage,
});
