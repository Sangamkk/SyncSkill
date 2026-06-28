import "./components.css";
import CertificateCard from "../../components/CertificateCard";

function Certificates() {

    const certificates = [
        {
            title:"AWS Cloud Practitioner",
            issuer:"AWS",
            aiPrediction:"True",
            confidence:96,
            status:"Pending",
            file:"uploads/certificates/aws.jpg"
        },
        {
            title:"Python Course",
            issuer:"Coursera",
            aiPrediction:"True",
            confidence:93,
            status:"Verified",
            file:"uploads/certificates/python.jpg"
        }
    ];

    return(

        <div>

            {certificates.map((certificate,index)=>(

                <CertificateCard
                    key={index}
                    certificate={certificate}
                />

            ))}

        </div>

    );

}

export default Certificates;