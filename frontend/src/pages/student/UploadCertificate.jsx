import StudentLayout from "../../layouts/StudentLayout";
import UploadCard from "../../components/UploadCard";
import { uploadCertificate } from "../../services/certificateService";
import "./UploadCertificate.css";

function UploadCertificate() {

  const uploadHandler = async (formData) => {

    try {

      const res = await uploadCertificate(formData);

      alert(res.message);

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Upload Failed"
      );

    }

  };

  return (

    <StudentLayout>
      <div className="upload-container">

        <UploadCard
          onUpload={uploadHandler}
        />

      </div>

    </StudentLayout>

  );

}

export default UploadCertificate;