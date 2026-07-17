import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";

import { useState } from "react";

function App() {

const services=[
{
title:"Web Development",
description:"Modern websites using React."
},
{
title:"Mobile Apps",
description:"Android & iOS Development"
},
{
title:"Cloud",
description:"AWS Azure DevOps"
},
{
title:"AI Solutions",
description:"Gemini AI Integration"
}
];

const [faqContent,setFaqContent]=useState([]);
const [isFaqLoading,setIsFaqLoading]=useState(false);

const [isChatbotOpen,setIsChatbotOpen]=useState(false);

return(

<div>

<Navbar/>

<Hero/>

<Services services={services}/>

<About/>

<FAQ
faqContent={faqContent}
setFaqContent={setFaqContent}
isFaqLoading={isFaqLoading}
setIsFaqLoading={setIsFaqLoading}
/>

<Contact/>

<Footer/>

<Chatbot
isChatbotOpen={isChatbotOpen}
setIsChatbotOpen={setIsChatbotOpen}
/>

</div>

)

}

export default App;