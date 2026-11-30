import React, { useState, useRef, useEffect } from "react";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
// Main App component
export default function App() {
  // Use a single state object to manage all CV data
  const [cvData, setCvData] = useState({
    personal: {
      name: "Talha Jubayer",
      jobTitle: "English Literature",
      mailingAddress: "House No-143, Shantibag, Motijheel, Dhaka-1217.",
      mobile: "+8801765244102",
      email: "talhajubayer368@gmail.com",
      photoUrl: "https://placehold.co/150x150/E5E7EB/1F2937?text=Photo",
      fatherName: "Md Abu Daud",
      motherName: "Nazma Akhter",
      presentAddress: "House No-143, Shantibag, Motijheel, Dhaka-1217.",
      permanentAddress: "Bauphal, Patuakhali, Barishal.",
      dateOfBirth: "22th December 2003",
      nationality: "Bangladeshi (by birth)",
      nationalId: "1510760752",
      religion: "Islam",
      gender: "Male",
      maritalStatus: "Unmarried",
      bloodGroup: "0+",
    },
    careerObjective:
      "Looking for a dynamic and challenging job to utilize my background and willing to work in a creative and technical environment where there are scope to utilize knowledge and creativity.",
    education: [
      {
        id: 1,
        degree: "BA Honour's in English",
        university: "Shiddeshwari Degree College",
        subject: "English",
        season: "2021-22",
      },
      {
        id: 2,
        degree: "Higher Secondary Certificate: (H.S.C)",
        university: "Trust College",
        subject: "Science",
        gpa: "5.00 (out of 5.00)",
        board: "Dhaka",
        passingYear: "2021",
      },
      {
        id: 3,
        degree: "Secondary School Certificate: (S.S.C)",
        university: "Bazemahal Secondary School",
        subject: "Science",
        gpa: "4.44",
        board: "Barishal",
        passingYear: "2019",
      },
    ],
    experience: [
      {
        id: 1,
        title: "Senior Software Engineer",
        company: "Tech Solutions Inc.",
        start: "2020-01",
        end: "Present",
        responsibilities: [
          "Led a team of 5 developers in the design and implementation of a new e-commerce platform.",
          "Developed and maintained RESTful APIs using Node.js and Express.",
          "Optimized database queries, resulting in a 30% reduction in load times.",
        ],
      },
    ],
    computerSkills:
      "Microsoft Office Program: MS Word, MS Excel, MS Power Point.\nE-mail and Internet Browsing.",
    languageProficiency:
      "Bangla: Reading Excellent, Writing Excellent, Speaking Excellent\nEnglish: Reading Excellent, Writing Excellent, Speaking Medium\nHindi: Reading Excellent, Writing Good, Speaking Excellent",
    programmingSkills: "JavaScript, React, Node.js, Python, C++, Java",
    declaration:
      "I certify to that best my knowledge and believe C.V correctly described my qualification and me. I understand that any will fully misstatement describe here in May disqualification or dismissal, if employed.",
    signatureUrl: "https://placehold.co/200x50/E5E7EB/1F2937?text=Signature",
  });

  const photoInputRef = useRef(null);
  const signatureInputRef = useRef(null);
  const cvPreviewRef = useRef(null);

  // State to track if PDF libraries are loaded
  const [librariesLoaded, setLibrariesLoaded] = useState(true); // Set to true since libraries are now imported
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState("");

  // Dynamically load the external libraries (FIX for Canvas environment)
  useEffect(() => {
    const loadScript = (src) => {
      return new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = src;
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () =>
          reject(new Error(`Failed to load script: ${src}`));
        document.head.appendChild(script);
      });
    };

    const loadLibraries = async () => {
      try {
        await loadScript(
          "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"
        );
        await loadScript(
          "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"
        );
        // Verify globals are available (jspdf exposes window.jspdf.jsPDF)
        const ready = Boolean(
          window.html2canvas && window.jspdf && window.jspdf.jsPDF
        );
        setLibrariesLoaded(ready);
        if (!ready) {
          console.error("PDF libraries did not initialize correctly.");
        }
      } catch (error) {
        console.error("Error loading PDF libraries:", error);
      }
    };

    loadLibraries();
  }, []); // Empty dependency array ensures this runs only once

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCvData((prevData) => ({
          ...prevData,
          personal: {
            ...prevData.personal,
            photoUrl: reader.result,
          },
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSignatureUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCvData((prevData) => ({
          ...prevData,
          signatureUrl: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    setCvData((prevData) => ({
      ...prevData,
      personal: {
        ...prevData.personal,
        [name]: value,
      },
    }));
  };

  const handleCareerObjectiveChange = (e) => {
    setCvData((prevData) => ({ ...prevData, careerObjective: e.target.value }));
  };

  const handleEducationChange = (e, id, type) => {
    const { value } = e.target;
    setCvData((prevData) => ({
      ...prevData,
      education: prevData.education.map((edu) =>
        edu.id === id ? { ...edu, [type]: value } : edu
      ),
    }));
  };

  const addEducation = () => {
    setCvData((prevData) => ({
      ...prevData,
      education: [
        ...prevData.education,
        {
          id: Date.now(),
          degree: "",
          university: "",
          subject: "",
          gpa: "",
          board: "",
          passingYear: "",
          season: "",
        },
      ],
    }));
  };

  const removeEducation = (id) => {
    setCvData((prevData) => ({
      ...prevData,
      education: prevData.education.filter((edu) => edu.id !== id),
    }));
  };

  const handleExperienceChange = (e, id, type) => {
    const { value } = e.target;
    setCvData((prevData) => ({
      ...prevData,
      experience: prevData.experience.map((exp) =>
        exp.id === id ? { ...exp, [type]: value } : exp
      ),
    }));
  };

  const handleExperienceResponsibilitiesChange = (e, id) => {
    const responsibilitiesArray = e.target.value.split("\n");
    setCvData((prevData) => {
      const updatedExperience = prevData.experience.map((exp) =>
        exp.id === id
          ? {
              ...exp,
              responsibilities: responsibilitiesArray.filter((resp) => resp),
            }
          : exp
      );
      return { ...prevData, experience: updatedExperience };
    });
  };

  const addExperience = () => {
    setCvData((prevData) => ({
      ...prevData,
      experience: [
        ...prevData.experience,
        {
          id: Date.now(),
          title: "",
          company: "",
          start: "",
          end: "",
          responsibilities: [""],
        },
      ],
    }));
  };

  const removeExperience = (id) => {
    setCvData((prevData) => ({
      ...prevData,
      experience: prevData.experience.filter((exp) => exp.id !== id),
    }));
  };

  const handleComputerSkillsChange = (e) => {
    setCvData((prevData) => ({ ...prevData, computerSkills: e.target.value }));
  };

  const handleProgrammingSkillsChange = (e) => {
    setCvData((prevData) => ({
      ...prevData,
      programmingSkills: e.target.value,
    }));
  };

  const handleLanguageProficiencyChange = (e) => {
    setCvData((prevData) => ({
      ...prevData,
      languageProficiency: e.target.value,
    }));
  };

  const handleDeclarationChange = (e) => {
    setCvData((prevData) => ({ ...prevData, declaration: e.target.value }));
  };

  const removeCareerObjective = () =>
    setCvData((prevData) => ({ ...prevData, careerObjective: "" }));
  const removeComputerSkills = () =>
    setCvData((prevData) => ({ ...prevData, computerSkills: "" }));
  const removeProgrammingSkills = () =>
    setCvData((prevData) => ({ ...prevData, programmingSkills: "" }));
  const removeLanguageProficiency = () =>
    setCvData((prevData) => ({ ...prevData, languageProficiency: "" }));
  const removeDeclaration = () =>
    setCvData((prevData) => ({ ...prevData, declaration: "" }));

  const removePhoto = () =>
    setCvData((prevData) => ({
      ...prevData,
      personal: { ...prevData.personal, photoUrl: "" },
    }));
  const removeSignature = () =>
    setCvData((prevData) => ({ ...prevData, signatureUrl: "" }));

  // Main download handler for PDF
  const handleDownloadPDF = async () => {
    // Determine which libraries to use (CDN globals or local imports)
    const h2c = window.html2canvas || html2canvas;
    const jspdfConstructor = (window.jspdf && window.jspdf.jsPDF) || jsPDF;

    if (!h2c || !jspdfConstructor || !cvPreviewRef.current) {
      console.error("PDF libraries not fully loaded or element not found.");
      // If we are in the canvas environment and librariesLoaded is false, we wait.
      if (!librariesLoaded) return;
      return;
    }

    const element = cvPreviewRef.current;
    const prevClass = element.className;
    // Apply temporary styling changes for clean PDF output
    element.className =
      prevClass.replace(
        /shadow-[^\s]+|shadow|border-[^\s]+|rounded-[^\s]+/g,
        ""
      ) + " bg-white";

    const removeButtons = element.querySelectorAll(".remove-button");
    removeButtons.forEach((btn) => (btn.style.display = "none"));

    const options = {
      scale: Math.max(2, window.devicePixelRatio || 1),
      useCORS: true,
      backgroundColor: "#ffffff",
      windowWidth: element.scrollWidth,
      windowHeight: element.scrollHeight,
      // FIX: Added allowTaint to prevent issues with local file/data URLs
      allowTaint: true,
    };

    try {
      const canvas = await h2c(element, options); // Use h2c
      element.className = prevClass; // Restore classes
      removeButtons.forEach((btn) => (btn.style.display = "block")); // Restore buttons

      // Use the imported jsPDF object
      const pdf = new jspdfConstructor({
        // Use jspdfConstructor
        orientation: "portrait",
        unit: "mm",
        format: "a4",
        compress: true,
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const pxPageHeight = Math.floor((pageHeight / pageWidth) * canvasWidth);

      let yOffset = 0;
      let pageIndex = 0;
      const margin = 10;
      const printableWidth = pageWidth - 2 * margin;

      while (yOffset < canvasHeight) {
        if (pageIndex > 0) pdf.addPage();

        const sliceHeight = Math.min(pxPageHeight, canvasHeight - yOffset);
        const pageCanvas = document.createElement("canvas");
        pageCanvas.width = canvasWidth;
        pageCanvas.height = sliceHeight;
        const ctx = pageCanvas.getContext("2d");
        ctx.drawImage(
          canvas,
          0,
          yOffset,
          canvasWidth,
          sliceHeight,
          0,
          0,
          canvasWidth,
          sliceHeight
        );
        const imgData = pageCanvas.toDataURL("image/jpeg", 1.0);
        const imgWidth = printableWidth;
        const imgHeight = (sliceHeight * imgWidth) / canvasWidth;
        pdf.addImage(
          imgData,
          "JPEG",
          margin,
          margin,
          imgWidth,
          imgHeight,
          undefined,
          "FAST"
        );

        yOffset += sliceHeight;
        pageIndex += 1;
      }

      pdf.save("my-cv.pdf");
    } catch (error) {
      console.error("Error generating PDF:", error);
      // Ensure UI cleanup even on error
      if (element) {
        element.className = prevClass;
        removeButtons.forEach((btn) => (btn.style.display = "block"));
      }
    }
  };

  // Enhanced download handler with better error handling and OKLCH color fix
  const handleDownloadPDFEnhanced = async () => {
    if (isDownloading) {
      setDownloadStatus("Download already in progress...");
      return;
    }

    setIsDownloading(true);
    setDownloadStatus("Initializing PDF generation...");

    try {
      // Check if libraries are available
      const h2c = window.html2canvas || html2canvas;
      const jspdfConstructor = (window.jspdf && window.jspdf.jsPDF) || jsPDF;

      if (!h2c || !jspdfConstructor || !cvPreviewRef.current) {
        throw new Error("PDF libraries not loaded or CV element not found");
      }

      const element = cvPreviewRef.current;
      const prevClass = element.className;

      // Create temporary style to fix OKLCH and modern color functions
      const tempStyle = document.createElement("style");
      tempStyle.id = "pdf-color-fix";
      tempStyle.textContent = `
        /* Fix for OKLCH and modern CSS color functions */
        * {
          color: inherit !important;
        }
        .bg-gray-50 { background-color: #f9fafb !important; }
        .bg-white { background-color: #ffffff !important; }
        .bg-gray-100 { background-color: #f3f4f6 !important; }
        .bg-gray-200 { background-color: #e5e7eb !important; }
        .bg-gray-300 { background-color: #d1d5db !important; }
        .bg-gray-400 { background-color: #9ca3af !important; }
        .bg-gray-500 { background-color: #6b7280 !important; }
        .bg-gray-600 { background-color: #4b5563 !important; }
        .bg-gray-700 { background-color: #374151 !important; }
        .bg-gray-800 { background-color: #1f2937 !important; }
        .bg-gray-900 { background-color: #111827 !important; }
        .text-gray-50 { color: #f9fafb !important; }
        .text-gray-100 { color: #f3f4f6 !important; }
        .text-gray-200 { color: #e5e7eb !important; }
        .text-gray-300 { color: #d1d5db !important; }
        .text-gray-400 { color: #9ca3af !important; }
        .text-gray-500 { color: #6b7280 !important; }
        .text-gray-600 { color: #4b5563 !important; }
        .text-gray-700 { color: #374151 !important; }
        .text-gray-800 { color: #1f2937 !important; }
        .text-gray-900 { color: #111827 !important; }
        .border-gray-200 { border-color: #e5e7eb !important; }
        .border-gray-300 { border-color: #d1d5db !important; }
        .bg-indigo-500 { background-color: #6366f1 !important; }
        .bg-indigo-600 { background-color: #4f46e5 !important; }
        .bg-blue-500 { background-color: #3b82f6 !important; }
        .bg-blue-600 { background-color: #2563eb !important; }
        .bg-green-600 { background-color: #16a34a !important; }
        .bg-green-700 { background-color: #15803d !important; }
        .bg-red-100 { background-color: #fee2e2 !important; }
        .bg-red-500 { background-color: #ef4444 !important; }
        .bg-red-600 { background-color: #dc2626 !important; }
        .bg-yellow-500 { background-color: #eab308 !important; }
        .bg-yellow-600 { background-color: #ca8a04 !important; }
        .text-red-700 { color: #b91c1c !important; }
        .text-green-700 { color: #15803d !important; }
        .border-red-400 { border-color: #f87171 !important; }
        .border-green-400 { border-color: #4ade80 !important; }
      `;
      document.head.appendChild(tempStyle);

      // Apply styling for PDF
      element.className =
        prevClass.replace(
          /shadow-[^\s]+|shadow|border-[^\s]+|rounded-[^\s]+/g,
          ""
        ) + " bg-white";

      const removeButtons = element.querySelectorAll(".remove-button");
      removeButtons.forEach((btn) => {
        if (btn) btn.style.display = "none";
      });

      // Enhanced html2canvas options
      const options = {
        scale: Math.max(2, window.devicePixelRatio || 1),
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#ffffff",
        windowWidth: element.scrollWidth,
        windowHeight: element.scrollHeight,
        logging: false,
        imageTimeout: 15000,
        removeContainer: true,
      };

      setDownloadStatus("Generating PDF...");
      console.log("Generating PDF...");
      const canvas = await h2c(element, options);

      if (!canvas || canvas.width === 0 || canvas.height === 0) {
        throw new Error("Failed to generate canvas from CV content");
      }

      const pdf = new jspdfConstructor({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
        compress: true,
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const pxPageHeight = Math.floor((pageHeight / pageWidth) * canvasWidth);

      let yOffset = 0;
      let pageIndex = 0;
      const margin = 10;
      const printableWidth = pageWidth - 2 * margin;
      const printableHeight = pageHeight - 2 * margin;

      while (yOffset < canvasHeight) {
        if (pageIndex > 0) {
          pdf.addPage();
        }

        const sliceHeight = Math.min(pxPageHeight, canvasHeight - yOffset);

        if (sliceHeight <= 0) break;

        const pageCanvas = document.createElement("canvas");
        pageCanvas.width = canvasWidth;
        pageCanvas.height = sliceHeight;
        const ctx = pageCanvas.getContext("2d");

        if (!ctx) {
          throw new Error("Failed to get canvas context");
        }

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvasWidth, sliceHeight);
        ctx.drawImage(
          canvas,
          0,
          yOffset,
          canvasWidth,
          sliceHeight,
          0,
          0,
          canvasWidth,
          sliceHeight
        );

        const imgData = pageCanvas.toDataURL("image/jpeg", 0.95);
        const imgWidth = printableWidth;
        const imgHeight = Math.min(
          (sliceHeight * imgWidth) / canvasWidth,
          printableHeight
        );

        pdf.addImage(
          imgData,
          "JPEG",
          margin,
          margin,
          imgWidth,
          imgHeight,
          undefined,
          "FAST"
        );

        yOffset += sliceHeight;
        pageIndex += 1;

        if (pageIndex > 50) {
          console.warn("Maximum page limit reached");
          break;
        }
      }

      setDownloadStatus("Saving PDF file...");
      const fileName = `CV_${
        cvData.personal.name.replace(/\s+/g, "_") || "Resume"
      }_${new Date().toISOString().split("T")[0]}.pdf`;
      pdf.save(fileName);

      setDownloadStatus("PDF generated successfully!");
      console.log("PDF generated successfully!");
    } catch (error) {
      console.error("Error generating PDF:", error);
      setDownloadStatus(`Error: ${error.message}`);
      alert(`Failed to generate PDF: ${error.message}`);
    } finally {
      // Cleanup
      const element = cvPreviewRef.current;
      if (element) {
        element.className = element.className.replace(
          /shadow-[^\s]+|shadow|border-[^\s]+|rounded-[^\s]+/g,
          ""
        );
        const removeButtons = element.querySelectorAll(".remove-button");
        removeButtons.forEach((btn) => {
          if (btn) btn.style.display = "block";
        });
      }

      // Remove temporary style
      const tempStyle = document.getElementById("pdf-color-fix");
      if (tempStyle && tempStyle.parentNode) {
        tempStyle.parentNode.removeChild(tempStyle);
      }

      setIsDownloading(false);
      setTimeout(() => setDownloadStatus(""), 3000); // Clear status after 3 seconds
    }
  };

  return (
    <div className="flex flex-col lg:flex-row bg-gray-50 min-h-screen font-sans antialiased">
      {/* Input Form Section */}
      <div className="w-full lg:w-1/2 p-4 md:p-8 lg:p-12 overflow-y-auto print:hidden">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
          CV Generator
        </h1>
        <p className="text-gray-600 mb-8">
          Fill out the form below to generate your professional CV.
        </p>

        {/* Form sections */}
        <section className="relative bg-white p-6 rounded-xl shadow-md mb-6 border border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            Personal Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              value={cvData.personal.name}
              onChange={handlePersonalChange}
              placeholder="Full Name"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="text"
              name="jobTitle"
              value={cvData.personal.jobTitle}
              onChange={handlePersonalChange}
              placeholder="Job Title"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="text"
              name="mailingAddress"
              value={cvData.personal.mailingAddress}
              onChange={handlePersonalChange}
              placeholder="Mailing Address"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="tel"
              name="mobile"
              value={cvData.personal.mobile}
              onChange={handlePersonalChange}
              placeholder="Mobile"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="email"
              name="email"
              value={cvData.personal.email}
              onChange={handlePersonalChange}
              placeholder="Email"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="text"
              name="fatherName"
              value={cvData.personal.fatherName}
              onChange={handlePersonalChange}
              placeholder="Father's Name"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="text"
              name="motherName"
              value={cvData.personal.motherName}
              onChange={handlePersonalChange}
              placeholder="Mother's Name"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="text"
              name="presentAddress"
              value={cvData.personal.presentAddress}
              onChange={handlePersonalChange}
              placeholder="Present Address"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="text"
              name="permanentAddress"
              value={cvData.personal.permanentAddress}
              onChange={handlePersonalChange}
              placeholder="Permanent Address"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="text"
              name="dateOfBirth"
              value={cvData.personal.dateOfBirth}
              onChange={handlePersonalChange}
              placeholder="Date of Birth"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="text"
              name="nationality"
              value={cvData.personal.nationality}
              onChange={handlePersonalChange}
              placeholder="Nationality"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="text"
              name="nationalId"
              value={cvData.personal.nationalId}
              onChange={handlePersonalChange}
              placeholder="National ID"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="text"
              name="religion"
              value={cvData.personal.religion}
              onChange={handlePersonalChange}
              placeholder="Religion"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="text"
              name="gender"
              value={cvData.personal.gender}
              onChange={handlePersonalChange}
              placeholder="Gender"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="text"
              name="maritalStatus"
              value={cvData.personal.maritalStatus}
              onChange={handlePersonalChange}
              placeholder="Marital Status"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="text"
              name="bloodGroup"
              value={cvData.personal.bloodGroup}
              onChange={handlePersonalChange}
              placeholder="Blood Group"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />

            <input
              type="file"
              ref={photoInputRef}
              onChange={handlePhotoUpload}
              accept="image/*"
              className="hidden"
            />
            <button
              onClick={() => photoInputRef.current?.click()}
              className="w-full bg-blue-500 text-white p-3 rounded-lg shadow-md hover:bg-blue-600 transition-colors duration-150 font-semibold mt-4 col-span-1 md:col-span-2"
            >
              Upload Photo
            </button>
          </div>
        </section>

        <section className="relative bg-white p-6 rounded-xl shadow-md mb-6 border border-gray-200">
          <button
            onClick={removeCareerObjective}
            className="absolute top-2 right-2 text-red-500 hover:text-red-700 transition-colors duration-150 text-xl"
            title="Remove Section"
          >
            &times;
          </button>
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            Career Objective
          </h2>
          <textarea
            name="careerObjective"
            value={cvData.careerObjective}
            onChange={handleCareerObjectiveChange}
            placeholder="Write your career objective..."
            rows="4"
            className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
          ></textarea>
        </section>

        <section className="relative bg-white p-6 rounded-xl shadow-md mb-6 border border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            Working Experience
          </h2>
          {cvData.experience.map((exp) => (
            <div
              key={exp.id}
              className="relative mb-6 p-4 border border-gray-300 rounded-lg"
            >
              <button
                onClick={() => removeExperience(exp.id)}
                className="absolute top-2 right-2 text-red-500 hover:text-red-700 transition-colors duration-150 text-xl"
                title="Remove Experience"
              >
                &times;
              </button>
              <input
                type="text"
                value={exp.title}
                onChange={(e) => handleExperienceChange(e, exp.id, "title")}
                placeholder="Job Title"
                className="w-full p-3 mb-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
              />
              <input
                type="text"
                value={exp.company}
                onChange={(e) => handleExperienceChange(e, exp.id, "company")}
                placeholder="Company"
                className="w-full p-3 mb-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
              />
              <div className="flex gap-4 mb-2">
                <input
                  type="text"
                  value={exp.start}
                  onChange={(e) => handleExperienceChange(e, exp.id, "start")}
                  placeholder="Start Date"
                  className="w-1/2 p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
                />
                <input
                  type="text"
                  value={exp.end}
                  onChange={(e) => handleExperienceChange(e, exp.id, "end")}
                  placeholder="End Date"
                  className="w-1/2 p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
                />
              </div>
              <textarea
                value={exp.responsibilities.join("\n")}
                onChange={(e) =>
                  handleExperienceResponsibilitiesChange(e, exp.id)
                }
                placeholder="Responsibilities (one per line)"
                rows="3"
                className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
              ></textarea>
            </div>
          ))}
          <button
            onClick={addExperience}
            className="w-full bg-indigo-500 text-white p-3 rounded-lg shadow-md hover:bg-indigo-600 transition-colors duration-150 font-semibold"
          >
            Add Experience
          </button>
        </section>

        <section className="relative bg-white p-6 rounded-xl shadow-md mb-6 border border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            Educational Qualifications
          </h2>
          {cvData.education.map((edu) => (
            <div
              key={edu.id}
              className="relative mb-6 p-4 border border-gray-300 rounded-lg"
            >
              <button
                onClick={() => removeEducation(edu.id)}
                className="absolute top-2 right-2 text-red-500 hover:text-red-700 transition-colors duration-150 text-xl"
                title="Remove Education"
              >
                &times;
              </button>
              <input
                type="text"
                value={edu.degree}
                onChange={(e) => handleEducationChange(e, edu.id, "degree")}
                placeholder="Degree Name"
                className="w-full p-3 mb-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
              />
              <input
                type="text"
                value={edu.university}
                onChange={(e) => handleEducationChange(e, edu.id, "university")}
                placeholder="University/Institution Name"
                className="w-full p-3 mb-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
              />
              <input
                type="text"
                value={edu.subject}
                onChange={(e) => handleEducationChange(e, edu.id, "subject")}
                placeholder="Subject/Group"
                className="w-full p-3 mb-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
              />
              <input
                type="text"
                value={edu.gpa}
                onChange={(e) => handleEducationChange(e, edu.id, "gpa")}
                placeholder="GPA/Division"
                className="w-full p-3 mb-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
              />
              <input
                type="text"
                value={edu.board}
                onChange={(e) => handleEducationChange(e, edu.id, "board")}
                placeholder="Name of Board"
                className="w-full p-3 mb-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
              />
              <input
                type="text"
                value={edu.passingYear}
                onChange={(e) =>
                  handleEducationChange(e, edu.id, "passingYear")
                }
                placeholder="Passing Year"
                className="w-full p-3 mb-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
              />
              <input
                type="text"
                value={edu.season}
                onChange={(e) => handleEducationChange(e, edu.id, "season")}
                placeholder="Season"
                className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
              />
            </div>
          ))}
          <button
            onClick={addEducation}
            className="w-full bg-indigo-500 text-white p-3 rounded-lg shadow-md hover:bg-indigo-600 transition-colors duration-150 font-semibold"
          >
            Add Education
          </button>
        </section>

        <section className="relative bg-white p-6 rounded-xl shadow-md mb-6 border border-gray-200">
          <button
            onClick={removeComputerSkills}
            className="absolute top-2 right-2 text-red-500 hover:text-red-700 transition-colors duration-150 text-xl"
            title="Remove Section"
          >
            &times;
          </button>
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            Computer Skill
          </h2>
          <textarea
            name="computerSkills"
            value={cvData.computerSkills}
            onChange={handleComputerSkillsChange}
            placeholder="List your computer skills, one per line."
            rows="3"
            className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
          ></textarea>
        </section>

        <section className="relative bg-white p-6 rounded-xl shadow-md mb-6 border border-gray-200">
          <button
            onClick={removeProgrammingSkills}
            className="absolute top-2 right-2 text-red-500 hover:text-red-700 transition-colors duration-150 text-xl"
            title="Remove Section"
          >
            &times;
          </button>
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            Programming Skill
          </h2>
          <textarea
            name="programmingSkills"
            value={cvData.programmingSkills}
            onChange={handleProgrammingSkillsChange}
            placeholder="List your programming skills, separated by commas or new lines."
            rows="3"
            className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
          ></textarea>
        </section>

        <section className="relative bg-white p-6 rounded-xl shadow-md mb-6 border border-gray-200">
          <button
            onClick={removeLanguageProficiency}
            className="absolute top-2 right-2 text-red-500 hover:text-red-700 transition-colors duration-150 text-xl"
            title="Remove Section"
          >
            &times;
          </button>
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            Language Proficiency
          </h2>
          <textarea
            name="languageProficiency"
            value={cvData.languageProficiency}
            onChange={handleLanguageProficiencyChange}
            placeholder="List your language skills (e.g., Language: Reading, Writing, Speaking)"
            rows="4"
            className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
          ></textarea>
        </section>

        <section className="relative bg-white p-6 rounded-xl shadow-md mb-6 border border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            Personal Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="fatherName"
              value={cvData.personal.fatherName}
              onChange={handlePersonalChange}
              placeholder="Father's Name"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="text"
              name="motherName"
              value={cvData.personal.motherName}
              onChange={handlePersonalChange}
              placeholder="Mother's Name"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="text"
              name="presentAddress"
              value={cvData.personal.presentAddress}
              onChange={handlePersonalChange}
              placeholder="Present Address"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="text"
              name="permanentAddress"
              value={cvData.personal.permanentAddress}
              onChange={handlePersonalChange}
              placeholder="Permanent Address"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="text"
              name="dateOfBirth"
              value={cvData.personal.dateOfBirth}
              onChange={handlePersonalChange}
              placeholder="Date of Birth"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="text"
              name="nationality"
              value={cvData.personal.nationality}
              onChange={handlePersonalChange}
              placeholder="Nationality"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="text"
              name="nationalId"
              value={cvData.personal.nationalId}
              onChange={handlePersonalChange}
              placeholder="National ID"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="text"
              name="religion"
              value={cvData.personal.religion}
              onChange={handlePersonalChange}
              placeholder="Religion"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="text"
              name="gender"
              value={cvData.personal.gender}
              onChange={handlePersonalChange}
              placeholder="Gender"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="text"
              name="maritalStatus"
              value={cvData.personal.maritalStatus}
              onChange={handlePersonalChange}
              placeholder="Marital Status"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
            <input
              type="text"
              name="bloodGroup"
              value={cvData.personal.bloodGroup}
              onChange={handlePersonalChange}
              placeholder="Blood Group"
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
            />
          </div>
        </section>

        <section className="relative bg-white p-6 rounded-xl shadow-md mb-6 border border-gray-200">
          <button
            onClick={removeDeclaration}
            className="absolute top-2 right-2 text-red-500 hover:text-red-700 transition-colors duration-150 text-xl"
            title="Remove Section"
          >
            &times;
          </button>
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            Declaration
          </h2>
          <textarea
            name="declaration"
            value={cvData.declaration}
            onChange={handleDeclarationChange}
            placeholder="Type your declaration here..."
            rows="4"
            className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
          ></textarea>
          <input
            type="file"
            ref={signatureInputRef}
            onChange={handleSignatureUpload}
            accept="image/*"
            className="hidden"
          />
          <button
            onClick={() => signatureInputRef.current?.click()}
            className="w-full bg-blue-500 text-white p-3 rounded-lg shadow-md hover:bg-blue-600 transition-colors duration-150 font-semibold mt-4"
          >
            Upload Signature
          </button>
        </section>

        {/* Download Button */}
        <div className="flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-4 mt-8">
          <button
            onClick={handleDownloadPDF}
            className={`text-white text-xl font-bold py-4 px-8 rounded-full shadow-lg transition-colors duration-200 ${
              librariesLoaded
                ? "bg-green-600 hover:bg-green-700"
                : "bg-gray-400 cursor-not-allowed"
            }`}
            disabled={!librariesLoaded}
          >
            {librariesLoaded ? "Download as PDF" : "Loading Libraries..."}
          </button>
          <button
            onClick={handleDownloadPDFEnhanced}
            className={`text-white text-xl font-bold py-4 px-8 rounded-full shadow-lg transition-colors duration-200 ${
              isDownloading
                ? "bg-yellow-500 hover:bg-yellow-600 cursor-wait"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
            disabled={isDownloading}
            title="Enhanced PDF download with better color support and error handling"
          >
            {isDownloading ? "Generating..." : "Download PDF (Enhanced)"}
          </button>
        </div>

        {/* Download Status */}
        {downloadStatus && (
          <div
            className={`mt-4 p-3 rounded-lg text-center ${
              downloadStatus.includes("Error")
                ? "bg-red-100 text-red-700 border border-red-300"
                : downloadStatus.includes("successfully")
                ? "bg-green-100 text-green-700 border border-green-300"
                : "bg-blue-100 text-blue-700 border border-blue-300"
            }`}
          >
            {downloadStatus}
          </div>
        )}
      </div>

      {/* CV Preview Section */}
      <div className="w-full lg:w-1/2 p-4 md:p-8 lg:p-12 border-t lg:border-t-0 lg:border-l border-gray-300 bg-gray-100 print:w-full print:p-0">
        <div
          id="cv-preview"
          ref={cvPreviewRef}
          className="bg-white rounded-xl shadow-lg p-8 md:p-10 lg:p-12 w-full mx-auto print:shadow-none print:rounded-none print:p-8"
        >
          {/* Header Section */}
          {(cvData.personal.name ||
            cvData.personal.jobTitle ||
            cvData.personal.mailingAddress ||
            cvData.personal.mobile ||
            cvData.personal.email ||
            cvData.personal.photoUrl) && (
            <header className="flex flex-col md:flex-row items-center justify-center md:justify-between mb-8 text-center md:text-left border-b-2 pb-4">
              <div className="flex flex-col md:mr-6 mb-4 md:mb-0">
                {cvData.personal.name && (
                  <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-1">
                    {cvData.personal.name}
                  </h1>
                )}
                {cvData.personal.jobTitle && (
                  <p className="text-gray-600 mb-3">
                    {cvData.personal.jobTitle}
                  </p>
                )}
                <div className="text-sm text-gray-500 space-y-1">
                  {cvData.personal.mailingAddress && (
                    <p>Mailing Address: {cvData.personal.mailingAddress}</p>
                  )}
                  {cvData.personal.mobile && (
                    <p>Mobile: {cvData.personal.mobile}</p>
                  )}
                  {cvData.personal.email && (
                    <p>E-mail: {cvData.personal.email}</p>
                  )}
                </div>
              </div>
              {cvData.personal.photoUrl && (
                <div className="relative">
                  <img
                    src={cvData.personal.photoUrl}
                    alt="User photo"
                    crossOrigin="anonymous"
                    className="w-[150px] h-[150px] object-cover shadow-md rounded-md"
                  />
                  <button
                    onClick={removePhoto}
                    className="remove-button absolute top-0 right-0 bg-red-500 text-white rounded-full h-6 w-6 flex items-center justify-center text-sm"
                    title="Remove Photo"
                  >
                    &times;
                  </button>
                </div>
              )}
            </header>
          )}

          {/* Career Objective Section */}
          {cvData.careerObjective && (
            <section className="mb-6" style={{ pageBreakInside: "avoid" }}>
              <h2 className="text-lg font-bold text-gray-800 border-b-2 border-gray-300 pb-1 mb-3 uppercase">
                Career Objective
              </h2>
              <p className="text-gray-700 leading-relaxed text-sm">
                {cvData.careerObjective}
              </p>
            </section>
          )}

          {/* Working Experience Section */}
          {cvData.experience.length > 0 && (
            <section className="mb-6" style={{ pageBreakInside: "avoid" }}>
              <h2 className="text-lg font-bold text-gray-800 border-b-2 border-gray-300 pb-1 mb-4 uppercase">
                Working Experience
              </h2>
              {cvData.experience.map((exp, index) => (
                <div
                  key={index}
                  className="mb-4 text-sm text-gray-700"
                  style={{ pageBreakInside: "avoid" }}
                >
                  <h3 className="text-base font-semibold text-gray-800 mb-1">
                    {exp.title} at {exp.company}
                  </h3>
                  <div className="flex justify-between">
                    <p>
                      {exp.start} - {exp.end}
                    </p>
                  </div>
                  {exp.responsibilities.length > 0 && (
                    <ul className="list-disc list-outside ml-5 space-y-1">
                      {exp.responsibilities.map(
                        (resp, i) => resp && <li key={i}>{resp}</li>
                      )}
                    </ul>
                  )}
                </div>
              ))}
            </section>
          )}

          {/* Educational Qualifications Section */}
          {cvData.education.length > 0 && (
            <section className="mb-6" style={{ pageBreakInside: "avoid" }}>
              <h2 className="text-lg font-bold text-gray-800 border-b-2 border-gray-300 pb-1 mb-4 uppercase">
                Educational Qualifications
              </h2>
              {cvData.education.map((edu, index) => (
                <div
                  key={index}
                  className="mb-4 text-sm text-gray-700"
                  style={{ pageBreakInside: "avoid" }}
                >
                  <h3 className="text-base font-semibold text-gray-800 mb-1">
                    {edu.degree}
                  </h3>
                  <p>
                    <strong>University/Institution:</strong> {edu.university}
                  </p>
                  <p>
                    <strong>Subject/Group:</strong> {edu.subject}
                  </p>
                  {edu.gpa && (
                    <p>
                      <strong>GPA/Division:</strong> {edu.gpa}
                    </p>
                  )}
                  {edu.board && (
                    <p>
                      <strong>Board:</strong> {edu.board}
                    </p>
                  )}
                  {edu.passingYear && (
                    <p>
                      <strong>Passing Year:</strong> {edu.passingYear}
                    </p>
                  )}
                  {edu.season && (
                    <p>
                      <strong>Season:</strong> {edu.season}
                    </p>
                  )}
                </div>
              ))}
            </section>
          )}

          {/* Computer Skill Section */}
          {cvData.computerSkills && (
            <section className="mb-6" style={{ pageBreakInside: "avoid" }}>
              <h2 className="text-lg font-bold text-gray-800 border-b-2 border-gray-300 pb-1 mb-3 uppercase">
                Computer Skill
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed">
                {cvData.computerSkills.replace(/\n/g, " ")}
              </p>
            </section>
          )}

          {/* Programming Skill Section */}
          {cvData.programmingSkills && (
            <section
              className="mb-6"
              style={{ pageBreakBefore: "always", pageBreakInside: "avoid" }}
            >
              <h2 className="text-lg font-bold text-gray-800 border-b-2 border-gray-300 pb-1 mb-3 uppercase">
                Programming Skill
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed">
                {cvData.programmingSkills}
              </p>
            </section>
          )}

          {/* Language Proficiency Section */}
          {cvData.languageProficiency && (
            <section className="mb-6" style={{ pageBreakInside: "avoid" }}>
              <h2 className="text-lg font-bold text-gray-800 border-b-2 border-gray-300 pb-1 mb-3 uppercase">
                Language Proficiency
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed">
                {cvData.languageProficiency.replace(/\n/g, " ")}
              </p>
            </section>
          )}

          {/* Personal Information Section */}
          {(cvData.personal.fatherName ||
            cvData.personal.motherName ||
            cvData.personal.presentAddress ||
            cvData.personal.permanentAddress ||
            cvData.personal.dateOfBirth ||
            cvData.personal.nationality ||
            cvData.personal.nationalId ||
            cvData.personal.religion ||
            cvData.personal.gender ||
            cvData.personal.maritalStatus ||
            cvData.personal.bloodGroup) && (
            <section className="mb-6" style={{ pageBreakInside: "avoid" }}>
              <h2 className="text-lg font-bold text-gray-800 border-b-2 border-gray-300 pb-1 mb-3 uppercase">
                Personal Information
              </h2>
              <div className="grid grid-cols-1 gap-y-1 text-sm text-gray-700">
                {cvData.personal.fatherName && (
                  <p>
                    <strong>Father's Name:</strong> {cvData.personal.fatherName}
                  </p>
                )}
                {cvData.personal.motherName && (
                  <p>
                    <strong>Mother's Name:</strong> {cvData.personal.motherName}
                  </p>
                )}
                {cvData.personal.presentAddress && (
                  <p>
                    <strong>Present Address:</strong>{" "}
                    {cvData.personal.presentAddress}
                  </p>
                )}
                {cvData.personal.permanentAddress && (
                  <p>
                    <strong>Permanent Address:</strong>{" "}
                    {cvData.personal.permanentAddress}
                  </p>
                )}
                {cvData.personal.dateOfBirth && (
                  <p>
                    <strong>Date of Birth:</strong>{" "}
                    {cvData.personal.dateOfBirth}
                  </p>
                )}
                {cvData.personal.nationality && (
                  <p>
                    <strong>Nationality:</strong> {cvData.personal.nationality}
                  </p>
                )}
                {cvData.personal.nationalId && (
                  <p>
                    <strong>National ID:</strong> {cvData.personal.nationalId}
                  </p>
                )}
                {cvData.personal.religion && (
                  <p>
                    <strong>Religion:</strong> {cvData.personal.religion}
                  </p>
                )}
                {cvData.personal.gender && (
                  <p>
                    <strong>Gender:</strong> {cvData.personal.gender}
                  </p>
                )}
                {cvData.personal.maritalStatus && (
                  <p>
                    <strong>Marital Status:</strong>{" "}
                    {cvData.personal.maritalStatus}
                  </p>
                )}
                {cvData.personal.bloodGroup && (
                  <p>
                    <strong>Blood Group:</strong> {cvData.personal.bloodGroup}
                  </p>
                )}
              </div>
            </section>
          )}

          {/* Declaration Section */}
          {cvData.declaration && (
            <section className="pb-24" style={{ pageBreakInside: "avoid" }}>
              <h2 className="text-lg font-bold text-gray-800 border-b-2 border-gray-300 pb-1 mb-3 uppercase">
                Declaration
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed">
                {cvData.declaration}
              </p>
            </section>
          )}

          {/* Signature Section */}
          <div
            className="flex justify-end pt-8 relative"
            style={{ pageBreakInside: "avoid" }}
          >
            {cvData.signatureUrl && (
              <>
                <img
                  src={cvData.signatureUrl}
                  alt="Signature"
                  crossOrigin="anonymous"
                  className="w-52 h-auto object-contain"
                />
                <button
                  onClick={removeSignature}
                  className="remove-button absolute top-0 right-0 bg-red-500 text-white rounded-full h-6 w-6 flex items-center justify-center text-sm"
                  title="Remove Signature"
                >
                  &times;
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
