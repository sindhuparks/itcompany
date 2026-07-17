function Servicecard({service}){

return(

<div className="shadow-lg p-5 rounded">

<h2>{service.title}</h2>

<p>{service.description}</p>

</div>

)

}

export default Servicecard;