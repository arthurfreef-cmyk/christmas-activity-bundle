import { createFileRoute } from '@tanstack/react-router';
import { ChristmasPage } from '@/components/ChristmasPage';
import { MetaPixel } from '@/components/MetaPixel';
export const Route = createFileRoute('/')({
  head: () => ({meta:[
    {title:'Christmas Kids Activity Bundle | 145 Activities & Stories – £9.99'},
    {name:'description',content:'Make Christmas magical with 145 printable activities and stories for children aged 4–10. Colouring, mazes, word games, maths and cosy stories. Digital PDF bundle for £9.99.'},
    {property:'og:title',content:'Christmas Kids Activity Bundle | 145 Festive Activities & Stories'},
    {property:'og:description',content:'145 printable Christmas activities and stories for ages 4–10. Festive fun at home for just £9.99.'},
    {property:'og:type',content:'website'},
    {name:'twitter:card',content:'summary_large_image'},
  ]}),
  component: () => <><MetaPixel/><ChristmasPage/></>,
});
