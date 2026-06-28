import StudentLayout from "../../layouts/StudentLayout";
import { useEffect, useState } from "react";
import { getCertificates } from "../../services/certificateService";

function Certificates() {
const [certificates, setCertificates] = useState([]);

useEffect(() => {

    fetchCertificates();

}, []);

const fetchCertificates = async () => {

    const data = await getCertificates();

    setCertificates(data);

};
  return (
    <StudentLayout>
      <div className="page-container">

        <h1>Certificates</h1>

        <div className="card">

          <p>
            No certificates uploaded yet.
          </p>

        </div>

      </div>
    </StudentLayout>
  );
}

export default Certificates;