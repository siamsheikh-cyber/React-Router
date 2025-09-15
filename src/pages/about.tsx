import { useLoaderData } from "react-router"


function About() {

    const Mydata = useLoaderData()
    console.log(Mydata);


    return (
        <>
            <div>my about : {Mydata.quote}</div>
        </>
    )
}

export default About
