import StudentLayout from "../../layouts/StudentLayout";

function Profile() {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return (
    <StudentLayout>
      <div className="page-container">
        <h1>Profile</h1>

        <div className="card">

          <p>
            <strong>Name:</strong>
            {" "}
            {user?.name}
          </p>

          <p>
            <strong>Email:</strong>
            {" "}
            {user?.email}
          </p>

          <p>
            <strong>Role:</strong>
            {" "}
            {user?.role}
          </p>

        </div>
      </div>
    </StudentLayout>
  );
}

export default Profile;