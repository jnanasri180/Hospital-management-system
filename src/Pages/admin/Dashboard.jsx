import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import Sidebar from "../../Components/Sidebar";
import Navbar from "../../Components/Navbar";
import { useLanguage } from "../../context/LanguageContext";
import { loadAdminDatabase } from "../../store/adminDatabaseApi";
import {
  BarChart3,
  BedDouble,
  Building2,
  ClipboardCheck,
  FileText,
  MessageSquareWarning,
  Settings2,
  ShieldAlert,
  UsersRound,
} from "lucide-react";
import {
  addDoctor,
  deleteDoctor,
  toggleDoctorOnCall,
  updateDoctor,
} from "../../store/slices/doctorSlice";
import {
  addDoctorToHospital,
  addHospital,
  deleteDoctorFromHospital,
  deleteHospital,
  updateDoctorInHospital,
  updateHospital,
  verifyHospital,
} from "../../store/slices/hospitalSlice";
import { blockUser, deleteUser, setUsers } from "../../store/slices/userSlice";
import { addSOS, deleteSOS, updateSOSStatus } from "../../store/slices/sosSlice";
import "../../Styles/Admin.css";

const buildAdminModules = (t) => [
  {
    title: t("hospitalManagementCard"),
    description: t("hospitalManagementCardCopy"),
    icon: Building2,
    items: t("hospitalActions").split(", "),
  },
  {
    title: t("doctorManagementCard"),
    description: t("doctorManagementCardCopy"),
    icon: UsersRound,
    items: t("doctorActions").split(", "),
  },
  {
    title: t("userManagementCard"),
    description: t("userManagementCardCopy"),
    icon: ShieldAlert,
    items: t("userActions").split(", "),
  },
  {
    title: t("sosAlertsCard"),
    description: t("sosAlertsCardCopy"),
    icon: ClipboardCheck,
    items: t("sosActions").split(", "),
  },
  {
    title: t("analyticsCard"),
    description: t("analyticsCardCopy"),
    icon: BarChart3,
    items: t("analyticsActions").split(", "),
  },
  {
    title: t("feedbackReviewsCard"),
    description: t("feedbackReviewsCardCopy"),
    icon: MessageSquareWarning,
    items: t("feedbackActions").split(", "),
  },
  {
    title: t("hospitalAvailabilityCard"),
    description: t("hospitalAvailabilityCardCopy"),
    icon: BedDouble,
    items: t("availabilityActions").split(", "),
  },
  {
    title: t("systemSettingsCard"),
    description: t("systemSettingsCardCopy"),
    icon: Settings2,
    items: t("settingsActions").split(", "),
  },
  {
    title: t("patientDatabaseCard"),
    description: t("patientDatabaseCardCopy"),
    icon: FileText,
    items: t("patientDatabaseActions").split(", "),
  },
];

const departments = ["Cardiology", "Orthopedics", "General Medicine", "Pediatrics", "Neurology"];
const shifts = ["Morning", "Evening", "Night"];

const emptyHospitalForm = { name: "", location: "", status: "Active", verified: false };
const emptyDoctorForm = {
  hospitalId: 1,
  name: "",
  department: departments[0],
  specialization: "",
  shift: shifts[0],
  onCall: false,
  credentials: "",
  experience: "",
  rating: "",
};
const emptyUserForm = { name: "", role: "patient", status: "active" };
const emptySosForm = { patient: "", type: "Cardiac", hospital: "", status: "pending" };
const weeklyAnalytics = [
  { label: "Mon", value: 42 },
  { label: "Tue", value: 58 },
  { label: "Wed", value: 65 },
  { label: "Thu", value: 54 },
  { label: "Fri", value: 72 },
  { label: "Sat", value: 49 },
  { label: "Sun", value: 61 },
];

export default function AdminDashboard() {
  const { t } = useLanguage();
  const dispatch = useDispatch();
  const location = useLocation();
  const activeSection = location.hash.replace(/^#/, "") || "overview";

  const hospitals = useSelector((state) => state.hospital.hospitals);
  const doctors = useSelector((state) => state.doctor.doctors);
  const users = useSelector((state) => state.user.users);
  const sosRequests = useSelector((state) => state.sos.requests);

  const [selectedHospitalId, setSelectedHospitalId] = useState(hospitals[0]?.id ?? 0);
  const [hospitalForm, setHospitalForm] = useState(emptyHospitalForm);
  const [editingHospitalId, setEditingHospitalId] = useState(null);
  const [doctorForm, setDoctorForm] = useState(emptyDoctorForm);
  const [editingDoctorId, setEditingDoctorId] = useState(null);
  const [activeDepartment, setActiveDepartment] = useState("All");
  const [userForm, setUserForm] = useState(emptyUserForm);
  const [sosForm, setSosForm] = useState(emptySosForm);
  const adminModules = buildAdminModules(t);

  const selectedHospital = hospitals.find((hospital) => hospital.id === selectedHospitalId) ?? hospitals[0];
  const selectedHospitalDoctors = useMemo(
    () => doctors.filter((doctor) => doctor.hospitalId === selectedHospital?.id),
    [doctors, selectedHospital?.id]
  );
  const visibleDoctors =
    activeDepartment === "All"
      ? selectedHospitalDoctors
      : selectedHospitalDoctors.filter((doctor) => doctor.department === activeDepartment);

  const stats = {
    hospitals: hospitals.length,
    doctors: doctors.length,
    users: users.length,
    sos: sosRequests.length,
  };

  const analyticsBars = [
    { label: t("overviewLabelHospitals"), value: Math.max(20, hospitals.length * 10) },
    { label: t("overviewLabelDoctors"), value: Math.max(20, doctors.length * 8) },
    { label: t("overviewLabelUsers"), value: Math.max(20, users.length * 9) },
    { label: t("overviewLabelSos"), value: Math.max(20, sosRequests.length * 18) },
    { label: t("verifiedRecord"), value: Math.max(20, hospitals.filter((hospital) => hospital.verified).length * 22) },
  ];

  const averageDoctorRating = selectedHospitalDoctors.length
    ? (selectedHospitalDoctors.reduce((sum, doctor) => sum + Number(doctor.rating), 0) / selectedHospitalDoctors.length).toFixed(1)
    : "0.0";

  useEffect(() => {
    dispatch(loadAdminDatabase());
  }, [dispatch]);

  useEffect(() => {
    if (activeSection === "overview") return;

    const element = document.getElementById(activeSection);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [activeSection]);

  const saveHospital = (event) => {
    event.preventDefault();

    if (editingHospitalId) {
      dispatch(updateHospital({ id: editingHospitalId, data: hospitalForm }));
      setEditingHospitalId(null);
    } else {
      dispatch(addHospital(hospitalForm));
    }

    setHospitalForm(emptyHospitalForm);
  };

  const loadHospital = (hospital) => {
    setSelectedHospitalId(hospital.id);
    setHospitalForm({
      name: hospital.name,
      location: hospital.location,
      status: hospital.status,
      verified: hospital.verified,
    });
    setEditingHospitalId(hospital.id);
  };

  const saveDoctor = (event) => {
    event.preventDefault();

    const payload = {
      hospitalId: Number(doctorForm.hospitalId),
      name: doctorForm.name,
      department: doctorForm.department,
      specialization: doctorForm.specialization,
      shift: doctorForm.shift,
      onCall: doctorForm.onCall,
      credentials: doctorForm.credentials,
      experience: Number(doctorForm.experience || 0),
      rating: Number(doctorForm.rating || 0),
    };

    if (editingDoctorId) {
      dispatch(updateDoctor({ id: editingDoctorId, data: payload }));
      dispatch(updateDoctorInHospital({ hospitalId: payload.hospitalId, doctorId: editingDoctorId, data: payload }));
      setEditingDoctorId(null);
    } else {
      dispatch(addDoctor(payload));
      dispatch(addDoctorToHospital({ hospitalId: payload.hospitalId, doctor: payload }));
    }

    setDoctorForm({ ...emptyDoctorForm, hospitalId: payload.hospitalId });
  };

  const loadDoctor = (doctor) => {
    setSelectedHospitalId(doctor.hospitalId);
    setDoctorForm({
      hospitalId: doctor.hospitalId,
      name: doctor.name,
      department: doctor.department,
      specialization: doctor.specialization,
      shift: doctor.shift,
      onCall: doctor.onCall,
      credentials: doctor.credentials,
      experience: doctor.experience,
      rating: doctor.rating,
    });
    setEditingDoctorId(doctor.id);
  };

  const saveUser = (event) => {
    event.preventDefault();
    dispatch(setUsers([...users, { id: Date.now(), ...userForm }]));
    setUserForm(emptyUserForm);
  };

  const saveSos = (event) => {
    event.preventDefault();
    dispatch(addSOS(sosForm));
    setSosForm(emptySosForm);
  };

  return (
    <div className="dashboard-container">
      <Sidebar
        activePath={`${location.pathname}${location.hash || ""}`}
        brandTitle={t("appName")}
        brandSubtitle={t("admin")}
        footerTitle={t("adminControlCenter")}
        footerCopy={t("adminControlCenterCopy")}
        items={[
          { label: t("dashboard"), to: "/admin", icon: "▣" },
          { label: t("hospitalManagementCard"), to: "/admin#hospital-management", icon: <Building2 size={16} /> },
          { label: t("doctorManagementCard"), to: "/admin#doctor-management", icon: <UsersRound size={16} /> },
          { label: t("userManagementCard"), to: "/admin#user-management", icon: <ShieldAlert size={16} /> },
          { label: t("sosAlertsCard"), to: "/admin#sos-management", icon: <ClipboardCheck size={16} /> },
          { label: t("analyticsCard"), to: "/admin#analytics-graph", icon: <BarChart3 size={16} /> },
          { label: t("analytics"), to: "/admin/analytics", icon: "◌" },
        ]}
      />

      <main className="dashboard-main">
        <Navbar title={t("adminDashboard")} subtitle={t("adminSubtitle")} />

        {activeSection === "overview" ? (
          <section className="admin-module-grid">
            {adminModules.map((module) => {
              const ModuleIcon = module.icon;

              return (
                <article key={module.title} className="admin-module-card content-card">
                  <div className="admin-module-header">
                    <div className="admin-module-icon">
                      <ModuleIcon size={18} />
                    </div>
                    <div>
                      <h3>{module.title}</h3>
                      <p>{module.description}</p>
                    </div>
                  </div>

                  <ul className="admin-module-list">
                    {module.items.map((item) => (
                      <li key={item}>
                        <FileText size={14} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </section>
        ) : null}

        {activeSection === "hospital-management" ? (
          <section id="hospital-management" className="admin-management-panel">
            <div className="admin-management-panel-header">
              <div>
                <span className="admin-section-eyebrow">{t("hospitalWorkspace")}</span>
                <h2>{t("manageHospitalsTitle")}</h2>
                <p>{t("hospitalWorkspaceCopy")}</p>
              </div>
              <div className="admin-management-chip-list">
                <span>{stats.hospitals} {t("overviewLabelHospitals")}</span>
                <span>{hospitals.filter((hospital) => hospital.verified).length} {t("verifiedRecord")}</span>
              </div>
            </div>

            <div className="admin-management-grid single-panel-grid">
              <article className="admin-panel-card content-card">
                <div className="admin-panel-card-header">
                  <div>
                    <span className="admin-section-eyebrow">{t("hospitalManagementCard")}</span>
                    <h3>{editingHospitalId ? t("editBtn") : t("addHospitalBtn")}</h3>
                  </div>
                  <select value={selectedHospitalId} onChange={(event) => setSelectedHospitalId(Number(event.target.value))}>
                    {hospitals.map((hospital) => (
                      <option key={hospital.id} value={hospital.id}>{hospital.name}</option>
                    ))}
                  </select>
                </div>

                <form className="admin-form-grid" onSubmit={saveHospital}>
                  <label>
                    <span>{t("hospitalName")}</span>
                    <input value={hospitalForm.name} onChange={(event) => setHospitalForm((current) => ({ ...current, name: event.target.value }))} required />
                  </label>
                  <label>
                    <span>{t("hospitalLocation")}</span>
                    <input value={hospitalForm.location} onChange={(event) => setHospitalForm((current) => ({ ...current, location: event.target.value }))} required />
                  </label>
                  <label>
                    <span>{t("hospitalStatus")}</span>
                    <select value={hospitalForm.status} onChange={(event) => setHospitalForm((current) => ({ ...current, status: event.target.value }))}>
                      <option value="Active">Active</option>
                      <option value="Pending">Pending</option>
                      <option value="Suspended">Suspended</option>
                    </select>
                  </label>
                  <label className="admin-checkbox-row">
                    <input type="checkbox" checked={hospitalForm.verified} onChange={(event) => setHospitalForm((current) => ({ ...current, verified: event.target.checked }))} />
                    <span>{t("verifiedRecord")}</span>
                  </label>

                  <div className="admin-button-row">
                    <button className="admin-primary-btn" type="submit">{editingHospitalId ? t("updateHospitalBtn") : t("addHospitalBtn")}</button>
                    <button className="admin-secondary-btn" type="button" onClick={() => { setHospitalForm(emptyHospitalForm); setEditingHospitalId(null); }}>{t("resetBtn")}</button>
                  </div>
                </form>

                <div className="admin-record-list">
                  {hospitals.map((hospital) => (
                    <article key={hospital.id} className="admin-record-card">
                      <div>
                        <h4>{hospital.name}</h4>
                        <p>{hospital.location}</p>
                      </div>
                      <div className="admin-record-meta">
                        <span>{hospital.status}</span>
                        <span>{hospital.verified ? t("verifiedRecord") : t("unverifyBtn")}</span>
                      </div>
                      <div className="admin-button-row compact">
                        <button className="admin-secondary-btn" type="button" onClick={() => loadHospital(hospital)}>{t("editBtn")}</button>
                        <button className="admin-secondary-btn" type="button" onClick={() => dispatch(verifyHospital(hospital.id))}>{hospital.verified ? t("unverifyBtn") : t("verifyBtn")}</button>
                        <button className="admin-secondary-btn danger-btn" type="button" onClick={() => dispatch(deleteHospital(hospital.id))}>{t("deleteBtn")}</button>
                      </div>
                    </article>
                  ))}
                </div>
              </article>
            </div>
          </section>
        ) : null}

        {activeSection === "doctor-management" ? (
          <section id="doctor-management" className="admin-management-panel">
            <div className="admin-management-panel-header">
              <div>
                <span className="admin-section-eyebrow">{t("doctorWorkspace")}</span>
                <h2>{t("manageDoctorsTitle")}</h2>
                <p>{t("doctorWorkspaceCopy")}</p>
              </div>
              <div className="admin-management-chip-list">
                <span>{stats.doctors} {t("overviewLabelDoctors")}</span>
                <span>{selectedHospitalDoctors.filter((doctor) => doctor.onCall).length} {t("onCall")}</span>
                <span>{selectedHospitalDoctors.length} in selected hospital</span>
                <span>{averageDoctorRating} avg rating</span>
              </div>
            </div>

            <div className="admin-management-grid single-panel-grid">
              <article className="admin-panel-card content-card">
                <div className="admin-panel-card-header">
                  <div>
                    <span className="admin-section-eyebrow">{t("doctorManagementCard")}</span>
                    <h3>{selectedHospital?.name ?? t("assignHospital")}</h3>
                    <p>{selectedHospital?.location ?? t("manageHospitals")}</p>
                  </div>
                  <select value={activeDepartment} onChange={(event) => setActiveDepartment(event.target.value)}>
                    <option value="All">All departments</option>
                    {departments.map((department) => (
                      <option key={department} value={department}>{department}</option>
                    ))}
                  </select>
                </div>

                <div className="admin-doctor-stats">
                  <div><span>Doctors</span><strong>{selectedHospitalDoctors.length}</strong></div>
                  <div><span>On-call</span><strong>{selectedHospitalDoctors.filter((doctor) => doctor.onCall).length}</strong></div>
                  <div><span>Avg. rating</span><strong>{averageDoctorRating}</strong></div>
                </div>

                <form className="admin-form-grid" onSubmit={saveDoctor}>
                  <label>
                    <span>{t("doctorProfile")}</span>
                    <input value={doctorForm.name} onChange={(event) => setDoctorForm((current) => ({ ...current, name: event.target.value }))} required />
                  </label>
                  <label>
                    <span>{t("assignHospital")}</span>
                    <select value={doctorForm.hospitalId} onChange={(event) => setDoctorForm((current) => ({ ...current, hospitalId: Number(event.target.value) }))}>
                      {hospitals.map((hospital) => (
                        <option key={hospital.id} value={hospital.id}>{hospital.name}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    <span>{t("assignDepartment")}</span>
                    <select value={doctorForm.department} onChange={(event) => setDoctorForm((current) => ({ ...current, department: event.target.value }))}>
                      {departments.map((department) => (
                        <option key={department} value={department}>{department}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    <span>{t("specialization")}</span>
                    <input value={doctorForm.specialization} onChange={(event) => setDoctorForm((current) => ({ ...current, specialization: event.target.value }))} required />
                  </label>
                  <label>
                    <span>{t("shift")}</span>
                    <select value={doctorForm.shift} onChange={(event) => setDoctorForm((current) => ({ ...current, shift: event.target.value }))}>
                      {shifts.map((shift) => (
                        <option key={shift} value={shift}>{shift}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    <span>{t("credentials")}</span>
                    <input value={doctorForm.credentials} onChange={(event) => setDoctorForm((current) => ({ ...current, credentials: event.target.value }))} placeholder="License or certificate id" />
                  </label>
                  <label>
                    <span>{t("experience")}</span>
                    <input type="number" min="0" value={doctorForm.experience} onChange={(event) => setDoctorForm((current) => ({ ...current, experience: event.target.value }))} required />
                  </label>
                  <label>
                    <span>{t("rating")}</span>
                    <input type="number" min="0" max="5" step="0.1" value={doctorForm.rating} onChange={(event) => setDoctorForm((current) => ({ ...current, rating: event.target.value }))} required />
                  </label>
                  <label className="admin-checkbox-row">
                    <input type="checkbox" checked={doctorForm.onCall} onChange={(event) => setDoctorForm((current) => ({ ...current, onCall: event.target.checked }))} />
                    <span>{t("onCall")}</span>
                  </label>

                  <div className="admin-button-row">
                    <button className="admin-primary-btn" type="submit">{editingDoctorId ? t("updateDoctorBtn") : t("addDoctorBtn")}</button>
                    <button className="admin-secondary-btn" type="button" onClick={() => { setDoctorForm({ ...emptyDoctorForm, hospitalId: selectedHospital?.id ?? 1 }); setEditingDoctorId(null); }}>{t("resetBtn")}</button>
                  </div>
                </form>

                <div className="admin-record-list">
                  {visibleDoctors.map((doctor) => (
                    <article key={doctor.id} className="admin-record-card admin-doctor-card">
                      <div>
                        <h4>{doctor.name}</h4>
                        <p>{doctor.department} • {doctor.specialization}</p>
                      </div>
                      <div className="admin-record-meta">
                        <span>{doctor.shift}</span>
                        <span>{doctor.onCall ? t("onCall") : t("clearOnCallBtn")}</span>
                        <span>{doctor.rating.toFixed(1)}★</span>
                      </div>
                      <div className="admin-doctor-detail-grid">
                        <div><span>{t("credentials")}</span><strong>{doctor.credentials}</strong></div>
                        <div><span>{t("experience")}</span><strong>{doctor.experience} years</strong></div>
                      </div>
                      <div className="admin-button-row compact">
                        <button className="admin-secondary-btn" type="button" onClick={() => loadDoctor(doctor)}>{t("editBtn")}</button>
                        <button className="admin-secondary-btn" type="button" onClick={() => dispatch(toggleDoctorOnCall(doctor.id))}>{doctor.onCall ? t("clearOnCallBtn") : t("setOnCallBtn")}</button>
                        <button className="admin-secondary-btn danger-btn" type="button" onClick={() => { dispatch(deleteDoctor(doctor.id)); dispatch(deleteDoctorFromHospital({ hospitalId: doctor.hospitalId, doctorId: doctor.id })); }}>{t("deleteBtn")}</button>
                      </div>
                    </article>
                  ))}
                </div>
              </article>
            </div>
          </section>
        ) : null}

        {activeSection === "user-management" ? (
          <section id="user-management" className="admin-management-panel">
            <div className="admin-management-panel-header">
              <div>
                <span className="admin-section-eyebrow">{t("userWorkspace")}</span>
                <h2>{t("manageUsersTitle")}</h2>
                <p>{t("userWorkspaceCopy")}</p>
              </div>
              <div className="admin-management-chip-list">
                <span>{users.length} {t("overviewLabelUsers")}</span>
                <span>{users.filter((user) => user.status === "active").length} active</span>
                <span>{users.filter((user) => user.status === "blocked").length} blocked</span>
              </div>
            </div>

            <div className="admin-management-grid single-panel-grid">
              <article className="admin-panel-card content-card">
                <form className="admin-form-grid" onSubmit={saveUser}>
                  <label>
                    <span>{t("fullName")}</span>
                    <input value={userForm.name} onChange={(event) => setUserForm((current) => ({ ...current, name: event.target.value }))} required />
                  </label>
                  <label>
                    <span>{t("selectRole")}</span>
                    <select value={userForm.role} onChange={(event) => setUserForm((current) => ({ ...current, role: event.target.value }))}>
                      <option value="patient">Patient</option>
                      <option value="hospital_admin">Hospital Admin</option>
                      <option value="admin">Admin</option>
                    </select>
                  </label>
                  <label>
                    <span>{t("hospitalStatus")}</span>
                    <select value={userForm.status} onChange={(event) => setUserForm((current) => ({ ...current, status: event.target.value }))}>
                      <option value="active">Active</option>
                      <option value="blocked">Blocked</option>
                    </select>
                  </label>
                  <div className="admin-button-row">
                    <button className="admin-primary-btn" type="submit">{t("addUserBtn")}</button>
                    <button className="admin-secondary-btn" type="button" onClick={() => setUserForm(emptyUserForm)}>{t("resetBtn")}</button>
                  </div>
                </form>

                <div className="admin-record-list">
                  {users.map((user) => (
                    <article key={user.id} className="admin-record-card">
                      <div>
                        <h4>{user.name}</h4>
                        <p>{user.role}</p>
                      </div>
                      <div className="admin-record-meta">
                        <span>{user.status}</span>
                      </div>
                      <div className="admin-button-row compact">
                        <button className="admin-secondary-btn" type="button" onClick={() => dispatch(blockUser(user.id))}>{t("blockBtn")}</button>
                        <button className="admin-secondary-btn danger-btn" type="button" onClick={() => dispatch(deleteUser(user.id))}>{t("deleteBtn")}</button>
                      </div>
                    </article>
                  ))}
                </div>
              </article>
            </div>
          </section>
        ) : null}

        {activeSection === "sos-management" ? (
          <section id="sos-management" className="admin-management-panel">
            <div className="admin-management-panel-header">
              <div>
                <span className="admin-section-eyebrow">{t("sosWorkspace")}</span>
                <h2>{t("manageSosTitle")}</h2>
                <p>{t("sosWorkspaceCopy")}</p>
              </div>
              <div className="admin-management-chip-list">
                <span>{sosRequests.length} requests</span>
                <span>{sosRequests.filter((request) => request.status === "pending").length} pending</span>
                <span>{sosRequests.filter((request) => request.status === "resolved").length} resolved</span>
              </div>
            </div>

            <div className="admin-management-grid single-panel-grid">
              <article className="admin-panel-card content-card">
                <form className="admin-form-grid" onSubmit={saveSos}>
                  <label>
                    <span>{t("patient")}</span>
                    <input value={sosForm.patient} onChange={(event) => setSosForm((current) => ({ ...current, patient: event.target.value }))} required />
                  </label>
                  <label>
                    <span>{t("emergency")}</span>
                    <select value={sosForm.type} onChange={(event) => setSosForm((current) => ({ ...current, type: event.target.value }))}>
                      <option value="Cardiac">Cardiac</option>
                      <option value="Accident">Accident</option>
                      <option value="Breathing">Breathing</option>
                      <option value="Unconscious">Unconscious</option>
                    </select>
                  </label>
                  <label>
                    <span>{t("hospital")}</span>
                    <input value={sosForm.hospital} onChange={(event) => setSosForm((current) => ({ ...current, hospital: event.target.value }))} required />
                  </label>
                  <div className="admin-button-row">
                    <button className="admin-primary-btn" type="submit">{t("addSosBtn")}</button>
                    <button className="admin-secondary-btn" type="button" onClick={() => setSosForm(emptySosForm)}>{t("resetBtn")}</button>
                  </div>
                </form>

                <div className="admin-record-list">
                  {sosRequests.map((request) => (
                    <article key={request.id} className="admin-record-card">
                      <div>
                        <h4>{request.patient}</h4>
                        <p>{request.type} • {request.hospital}</p>
                      </div>
                      <div className="admin-record-meta">
                        <span>{request.status}</span>
                      </div>
                      <div className="admin-button-row compact">
                        <button className="admin-secondary-btn" type="button" onClick={() => dispatch(updateSOSStatus({ id: request.id, status: "resolved" }))}>{t("resolveBtn")}</button>
                        <button className="admin-secondary-btn" type="button" onClick={() => dispatch(updateSOSStatus({ id: request.id, status: "pending" }))}>{t("pendingBtn")}</button>
                        <button className="admin-secondary-btn danger-btn" type="button" onClick={() => dispatch(deleteSOS(request.id))}>{t("deleteBtn")}</button>
                      </div>
                    </article>
                  ))}
                </div>
              </article>
            </div>
          </section>
        ) : null}

        {activeSection === "analytics-graph" ? (
          <section id="analytics-graph" className="admin-analytics-panel">
            <div className="admin-analytics-panel-header">
              <div>
                <span className="admin-section-eyebrow">{t("analyticsWorkspace")}</span>
                <h2>{t("manageAnalyticsTitle")}</h2>
                <p>{t("analyticsWorkspaceCopy")}</p>
              </div>
              <div className="admin-analytics-highlights">
                {analyticsBars.map((item) => (
                  <div key={item.label}>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="admin-analytics-grid">
              <article className="admin-analytics-card content-card">
                <div className="admin-analytics-chart-header">
                  <div>
                    <span className="admin-section-eyebrow">{t("reportingSurface")}</span>
                    <h3>{t("analyticsCard")}</h3>
                  </div>
                  <span className="admin-analytics-badge">Last 7 days</span>
                </div>

                <div className="admin-bar-chart">
                  {weeklyAnalytics.map((bar) => (
                    <div key={bar.label} className="admin-bar-column">
                      <div className="admin-bar-track">
                        <div className="admin-bar-fill" style={{ height: `${bar.value}%` }} />
                      </div>
                      <span className="admin-bar-value">{bar.value}</span>
                      <span className="admin-bar-label">{bar.label}</span>
                    </div>
                  ))}
                </div>
              </article>

              <article className="admin-analytics-card content-card">
                <div className="admin-analytics-chart-header">
                  <div>
                    <span className="admin-section-eyebrow">{t("reportingSurface")}</span>
                    <h3>{t("reportingCopy")}</h3>
                  </div>
                </div>

                <div className="admin-analytics-summary-list">
                  <div><span>{t("dashboard")}</span><strong>Friday</strong></div>
                  <div><span>{t("bookAppointment")}</span><strong>Monday</strong></div>
                  <div><span>{t("analytics")}</span><strong>+18%</strong></div>
                  <div><span>{t("admin")}</span><strong>Hospital + Doctor workflows</strong></div>
                </div>
              </article>
            </div>
          </section>
        ) : null}
      </main>
    </div>
  );
}
