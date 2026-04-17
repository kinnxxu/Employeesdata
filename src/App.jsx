import { useState, useEffect } from "react";

function App() {
  const [formData, setFormData] = useState({
    fullName: "",
    dob: "",
    gender: "Male",
    guardianName: "",
    maritalStatus: "Single",
    nationality: "",
    bloodGroup: "O+",
    phone: "",
    altPhone: "",
    email: "",
    currentAddress: "",
    permanentAddress: "",
    idType: "Passport",
    idNumber: "",
    aadhaar: "",
    pan: "",
    department: "",
    jobRole: "",
    joiningDate: "",
    employmentType: "Full-Time",
    workLocation: "",
    emergencyName: "",
    emergencyRelationship: "",
    emergencyPhone: "",
    qualification: "",
    school: "",
    gradYear: "",
    certifications: "",
    prevCompany: "",
    prevRole: "",
    prevDuration: "",
    leaveReason: "",
    signature: "",
    submissionDate: "2024-05-20",
  });

  const [isSameAddress, setIsSameAddress] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (isSameAddress) {
      setFormData((prev) => ({
        ...prev,
        permanentAddress: prev.currentAddress,
      }));
    }
  }, [isSameAddress, formData.currentAddress]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const scriptURL = "https://script.google.com/macros/s/AKfycbzDhrxrgwU3lCWRNRwhx_W0uYdxfBnRbUSD-3GX6coG_N372F7FO8cy9jepTQBn4Ovxqw/exec";

    try {
      if (scriptURL && scriptURL.includes("script.google.com")) {
        const params = new URLSearchParams();
        Object.entries(formData).forEach(([key, value]) => params.append(key, value));

        await fetch(scriptURL, {
          method: "POST",
          body: params,
          mode: "no-cors",
        });
        setShowSuccess(true);
      } else {
        console.warn("Valid Google Apps Script URL not detected. Simulating success...");
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setShowSuccess(true);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("There was an error submitting the form. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      dob: "",
      gender: "Male",
      guardianName: "",
      maritalStatus: "Single",
      nationality: "",
      bloodGroup: "O+",
      phone: "",
      altPhone: "",
      email: "",
      currentAddress: "",
      permanentAddress: "",
      idType: "Passport",
      idNumber: "",
      aadhaar: "",
      pan: "",
      department: "",
      jobRole: "",
      joiningDate: "",
      employmentType: "Full-Time",
      workLocation: "",
      emergencyName: "",
      emergencyRelationship: "",
      emergencyPhone: "",
      qualification: "",
      school: "",
      gradYear: "",
      certifications: "",
      prevCompany: "",
      prevRole: "",
      prevDuration: "",
      leaveReason: "",
      signature: "",
      submissionDate: "2024-05-20",
    });
    setIsSameAddress(false);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-header bg-slate-50/80 shadow-sm px-8 py-4 flex justify-between items-center max-w-full">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-dim flex items-center justify-center text-on-primary">
            <span className="material-symbols-outlined">corporate_fare</span>
          </div>
          <span className="text-xl font-bold tracking-tighter text-slate-800">Executive Ethereal</span>
        </div>
        <div className="hidden md:flex gap-8 items-center font-manrope tracking-tight font-semibold">
          <a className="text-blue-700 border-b-2 border-blue-600 pb-1" href="#">Employees</a>
        </div>
        <div className="flex gap-4"></div>
      </nav>

      <main className="pt-28 pb-20 px-6 max-w-6xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2">Employee Registration Form</h1>
          <p className="text-on-surface-variant text-lg">Please fill in all required employee details carefully to ensure accurate onboarding.</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Personal Details */}
            <section className="lg:col-span-8 bg-white rounded-xl p-8 shadow-sm ghost-border">
              <div className="flex items-center gap-3 mb-8">
                <span className="material-symbols-outlined text-primary">person</span>
                <h2 className="text-xl font-bold">Personal Details</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface-variant">Full Name</label>
                  <input name="fullName" value={formData.fullName} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3 placeholder:text-slate-400" placeholder="Johnathan Doe" required type="text" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface-variant">Date of Birth</label>
                  <input name="dob" value={formData.dob} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3" required type="date" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface-variant">Gender</label>
                  <select name="gender" value={formData.gender} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3">
                    <option>Male</option>
                    <option>Female</option>
                    <option>Non-binary</option>
                    <option>Prefer not to say</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface-variant">Father’s/Husband’s Name</label>
                  <input name="guardianName" value={formData.guardianName} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3" placeholder="Full Name" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface-variant">Marital Status</label>
                  <select name="maritalStatus" value={formData.maritalStatus} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3">
                    <option>Single</option>
                    <option>Married</option>
                    <option>Divorced</option>
                    <option>Widowed</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface-variant">Nationality</label>
                  <input name="nationality" value={formData.nationality} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3" placeholder="Global Citizen" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface-variant">Blood Group</label>
                  <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3">
                    <option>O+</option>
                    <option>O-</option>
                    <option>A+</option>
                    <option>A-</option>
                    <option>B+</option>
                    <option>B-</option>
                    <option>AB+</option>
                    <option>AB-</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Contact Details */}
            <section className="lg:col-span-4 bg-white rounded-xl p-8 shadow-sm ghost-border">
              <div className="flex items-center gap-3 mb-8">
                <span className="material-symbols-outlined text-primary">contact_phone</span>
                <h2 className="text-xl font-bold">Contact Details</h2>
              </div>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface-variant">Primary Phone</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 material-symbols-outlined text-lg">call</span>
                    <input name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg pl-12 pr-4 py-3" placeholder="+1 234 567 890" required type="tel" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface-variant">Alternate Phone</label>
                  <input name="altPhone" value={formData.altPhone} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3" placeholder="+1 987 654 321" type="tel" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface-variant">Email Address</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 material-symbols-outlined text-lg">mail</span>
                    <input name="email" value={formData.email} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg pl-12 pr-4 py-3" placeholder="john@ethereal.com" required type="email" />
                  </div>
                </div>
              </div>
            </section>

            {/* Address Details */}
            <section className="lg:col-span-12 bg-white rounded-xl p-8 shadow-sm ghost-border">
              <div className="flex items-center gap-3 mb-8">
                <span className="material-symbols-outlined text-primary">location_on</span>
                <h2 className="text-xl font-bold">Address Details</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Current Residence</h3>
                  <textarea name="currentAddress" value={formData.currentAddress} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3 resize-none" placeholder="Full address including ZIP/Postal Code" rows="4"></textarea>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Permanent Address</h3>
                    <label className="flex items-center gap-2 text-xs font-medium cursor-pointer">
                      <input type="checkbox" checked={isSameAddress} onChange={(e) => setIsSameAddress(e.target.checked)} className="rounded text-primary focus:ring-primary border-slate-300" />
                      Same as Current
                    </label>
                  </div>
                  <textarea name="permanentAddress" value={formData.permanentAddress} onChange={handleChange} readOnly={isSameAddress} className={`w-full bg-slate-50 border-none rounded-lg px-4 py-3 resize-none ${isSameAddress ? 'opacity-60' : ''}`} placeholder="Full address including ZIP/Postal Code" rows="4"></textarea>
                </div>
              </div>
            </section>

            {/* Identity & Employment */}
            <section className="lg:col-span-6 bg-white rounded-xl p-8 shadow-sm ghost-border">
              <div className="flex items-center gap-3 mb-8">
                <span className="material-symbols-outlined text-primary">fingerprint</span>
                <h2 className="text-xl font-bold">Identity & Verification</h2>
              </div>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-on-surface-variant">ID Type</label>
                    <select name="idType" value={formData.idType} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3">
                      <option>Passport</option>
                      <option>Driver's License</option>
                      <option>National ID</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-on-surface-variant">ID Number</label>
                    <input name="idNumber" value={formData.idNumber} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3" placeholder="ABC123456" type="text" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface-variant">Aadhaar Number</label>
                  <input name="aadhaar" value={formData.aadhaar} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3" placeholder="XXXX-XXXX-XXXX" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface-variant">PAN Number</label>
                  <input name="pan" value={formData.pan} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3" placeholder="ABCDE1234F" type="text" />
                </div>
              </div>
            </section>

            <section className="lg:col-span-6 bg-white rounded-xl p-8 shadow-sm ghost-border">
              <div className="flex items-center gap-3 mb-8">
                <span className="material-symbols-outlined text-primary">work</span>
                <h2 className="text-xl font-bold">Employment Details</h2>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface-variant">Department</label>
                  <input name="department" value={formData.department} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3" placeholder="Engineering" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface-variant">Job Role</label>
                  <input name="jobRole" value={formData.jobRole} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3" placeholder="Lead Developer" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface-variant">Joining Date</label>
                  <input name="joiningDate" value={formData.joiningDate} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3" type="date" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface-variant">Type</label>
                  <select name="employmentType" value={formData.employmentType} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3">
                    <option>Full-Time</option>
                    <option>Part-Time</option>
                    <option>Contractual</option>
                    <option>Intern</option>
                  </select>
                </div>
                <div className="col-span-2 space-y-2">
                  <label className="text-sm font-semibold text-on-surface-variant">Location</label>
                  <input name="workLocation" value={formData.workLocation} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3" placeholder="Remote / HQ" type="text" />
                </div>
              </div>
            </section>
            {/* Emergency Contact */}
            <section className="lg:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-start bg-blue-50/50 rounded-xl p-8">
              <div className="flex items-center gap-3 md:col-span-3 mb-2">
                <span className="material-symbols-outlined text-primary">emergency</span>
                <h2 className="text-xl font-bold">Emergency Contact</h2>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-on-surface-variant">Full Name</label>
                <input name="emergencyName" value={formData.emergencyName} onChange={handleChange} className="w-full bg-white border-none rounded-lg px-4 py-3" placeholder="Next of Kin" type="text" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-on-surface-variant">Relationship</label>
                <input name="emergencyRelationship" value={formData.emergencyRelationship} onChange={handleChange} className="w-full bg-white border-none rounded-lg px-4 py-3" placeholder="Spouse, Parent, etc." type="text" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-on-surface-variant">Contact Phone</label>
                <input name="emergencyPhone" value={formData.emergencyPhone} onChange={handleChange} className="w-full bg-white border-none rounded-lg px-4 py-3" placeholder="+1..." type="tel" />
              </div>
            </section>

            {/* Educational & Experience Details */}
            <section className="lg:col-span-12 bg-white rounded-xl p-8 shadow-sm ghost-border grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <span className="material-symbols-outlined text-primary">school</span>
                  <h2 className="text-xl font-bold">Educational Details</h2>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-on-surface-variant">Highest Qualification</label>
                    <input name="qualification" value={formData.qualification} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3" placeholder="Masters in Computer Science" type="text" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-on-surface-variant">School/College</label>
                    <input name="school" value={formData.school} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3" placeholder="University of Excellence" type="text" />
                  </div>
                  <div className="flex gap-4">
                    <div className="w-1/3 space-y-2">
                      <label className="text-sm font-semibold text-on-surface-variant">Grad Year</label>
                      <input name="gradYear" value={formData.gradYear} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3" placeholder="2020" type="text" />
                    </div>
                    <div className="w-2/3 space-y-2">
                      <label className="text-sm font-semibold text-on-surface-variant">Certifications</label>
                      <input name="certifications" value={formData.certifications} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3" placeholder="AWS, PMP, etc." type="text" />
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <span className="material-symbols-outlined text-primary">history_edu</span>
                  <h2 className="text-xl font-bold">Work Experience</h2>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-on-surface-variant">Latest Company</label>
                    <input name="prevCompany" value={formData.prevCompany} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3" placeholder="Tech Giants Inc." type="text" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-on-surface-variant">Role</label>
                      <input name="prevRole" value={formData.prevRole} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3" placeholder="Senior Analyst" type="text" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-on-surface-variant">Duration</label>
                      <input name="prevDuration" value={formData.prevDuration} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3" placeholder="3 Years" type="text" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-on-surface-variant">Reason for Leaving</label>
                    <input name="leaveReason" value={formData.leaveReason} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3" placeholder="Career growth" type="text" />
                  </div>
                </div>
              </div>
            </section>

            {/* Declaration */}
            <section className="lg:col-span-12 bg-white rounded-xl p-8 shadow-md border-2 border-slate-100">
              <div className="flex items-start gap-4 mb-8">
                <input className="mt-1 w-5 h-5 rounded text-primary focus:ring-primary border-slate-300" required type="checkbox" />
                <p className="text-slate-500 leading-relaxed">
                  I hereby declare that the information provided above is true to the best of my knowledge and belief. I understand that any misrepresentation of facts may lead to disqualification or dismissal from the organization.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface-variant">Applicant Signature Name</label>
                  <input name="signature" value={formData.signature} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3 border-b-2 border-primary/30" placeholder="Type full name as signature" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface-variant">Date</label>
                  <input name="submissionDate" value={formData.submissionDate} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-lg px-4 py-3" type="date" />
                </div>
              </div>
            </section>
          </div>

          <div className="flex flex-col md:flex-row gap-4 justify-end mt-12">
            <button type="button" onClick={handleReset} className="px-8 py-4 text-primary font-bold hover:bg-primary/5 rounded-full transition-all">
              Clear Form
            </button>
            <button type="submit" disabled={isSubmitting} className="px-10 py-4 bg-gradient-to-br from-primary to-primary-dim text-white font-bold rounded-full shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-3">
              <span>{isSubmitting ? "Processing..." : "Submit Registration"}</span>
              {isSubmitting && <span className="animate-spin material-symbols-outlined">progress_activity</span>}
            </button>
          </div>
        </form>
      </main>

      <footer className="bg-white py-12 border-t border-slate-100 mt-20">
        <div className="max-w-7xl mx-auto px-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-slate-500">© 2024 Executive Ethereal Curator. All rights reserved.</p>
          <div className="flex gap-8 text-sm text-slate-500">
            <a className="hover:text-primary transition-all hover:underline" href="#">Privacy Policy</a>
            <a className="hover:text-primary transition-all hover:underline" href="#">Terms of Service</a>
            <a className="hover:text-primary transition-all hover:underline" href="#">Help Center</a>
          </div>
        </div>
      </footer>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-md transition-opacity duration-300">
          <div className="bg-white rounded-3xl p-10 max-w-md w-full mx-4 shadow-2xl text-center transform scale-100 transition-transform duration-300">
            <div className="w-20 h-20 bg-blue-50 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Registration Successful</h3>
            <p className="text-slate-500 mb-8">The employee details have been successfully recorded in our central database.</p>
            <button className="w-full py-4 bg-primary text-white font-bold rounded-full hover:bg-opacity-90 transition-all" onClick={() => { setShowSuccess(false); handleReset(); }}>
              Great, thanks!
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
