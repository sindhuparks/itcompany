import ServiceCard from "./ServiceCard";

function Services({services}){

return(

<section id="services" className="py-20">

<h1 className="text-center text-4xl font-bold">

Our Services

</h1>

<div className="grid md:grid-cols-4 gap-6 mt-10">

{
services.map((item,index)=>

<ServiceCard key={index} service={item}/>

)
}

</div>

</section>

)

}

export default Services;