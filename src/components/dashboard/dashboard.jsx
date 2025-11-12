import React, { useEffect, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { motion as Motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ReceiptIndianRupee, ShieldCheck } from "lucide-react";
import { API_BASE_URL } from "@/config";

const Dashboard = ({ userEmail }) => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    if (!userEmail) return;

    const fetchCourses = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/courses/${userEmail}`);
        setCourses(res.data);
      } catch (err) {
        console.error("Failed to fetch courses:", err);
      }
    };

    fetchCourses();
  }, [userEmail]);

  const downloadReceipt = (course) => {
    const taxable = course.price;
    const cgst = taxable * 0.05;
    const sgst = taxable * 0.05;
    const finalAmount = taxable + cgst + sgst;

    const doc = new jsPDF();
    const logo = "/images.jpeg";
    doc.addImage(logo, "JPEG", 150, 12, 40, 14);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text("Hackethics138", 20, 20);
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(`Invoice for ${course.name}`, 20, 32);
    doc.text(`Email: ${course.email}`, 20, 40);

    doc.line(20, 45, 190, 45);

    doc.setFont("helvetica", "bold");
    doc.text("Invoice Details", 20, 55);
    doc.setFont("helvetica", "normal");
    doc.text(`Invoice ID: ${course.paymentId}`, 20, 65);
    doc.text(`Issued on: ${new Date(course.date).toLocaleString()}`, 20, 73);

    doc.line(20, 80, 190, 80);

    doc.setFont("helvetica", "bold");
    doc.text("Course Summary", 20, 90);
    doc.setFont("helvetica", "normal");
    doc.text(`Course: ${course.title}`, 20, 100);
    doc.text(`Recipient: ${course.name}`, 20, 108);
    doc.text(`Billing Address: ${course.address || "N/A"}`, 20, 116);
    doc.text(`Contact: ${course.mobile || "N/A"}`, 20, 124);

    autoTable(doc, {
      startY: 132,
      head: [
        [
          "Item",
          "HSN/SAC",
          "Qty",
          "Rate (₹)",
          "Taxable (₹)",
          "CGST 5%",
          "SGST 5%",
          "Total (₹)",
        ],
      ],
      body: [
        [
          course.title,
          "9983",
          "1",
          `${Math.round(taxable)}`,
          `${Math.round(taxable)}`,
          `${Math.round(cgst)}`,
          `${Math.round(sgst)}`,
          `${Math.round(finalAmount)}`,
        ],
      ],
    });

    const finalY = doc.previousAutoTable.finalY + 10;

    doc.setFont("helvetica", "bold");
    doc.text(
      `Invoice Total (Incl. GST): ₹${finalAmount.toFixed(2)}`,
      20,
      finalY
    );
    doc.setFont("helvetica", "normal");
    doc.text("Authorized Signatory", 150, finalY);

    doc.line(20, finalY + 10, 190, finalY + 10);
    doc.setFont("helvetica", "bold");
    doc.text("Notes", 20, finalY + 20);
    doc.setFont("helvetica", "normal");
    doc.text(
      "Please retain this receipt. Reach out to billing@hackethics138.com for GST queries.",
      20,
      finalY + 28
    );

    doc.save(`${course.title}_receipt.pdf`);
  };

  return (
    <section className="relative py-12 sm:py-16">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-[10%] top-[12%] h-48 w-48 rounded-full bg-cyan-500/20 blur-[140px]" />
        <div className="absolute right-[10%] top-[45%] h-52 w-52 rounded-full bg-blue-600/20 blur-[160px]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="space-y-3">
          <Badge className="border border-cyan-400/40 bg-cyan-500/10 text-cyan-200">
            Your learning ledger
          </Badge>
          <h2 className="text-3xl font-semibold text-slate-50 sm:text-4xl">
            Courses & receipts
          </h2>
          <p className="text-base text-slate-400">
            Download official GST receipts and revisit your enrolled content any
            time.
          </p>
        </div>

        {courses.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-white/10 bg-slate-900/70 p-10 text-center text-slate-300 shadow-lg shadow-cyan-500/10 backdrop-blur-xl">
            You haven’t enrolled in any courses yet.
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {courses.map((course, index) => (
              <Motion.div
                key={course.paymentId}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-lg shadow-cyan-500/10 backdrop-blur-xl"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm text-cyan-200">
                    <ShieldCheck className="size-4" />
                    <span>
                      Access granted · {new Date(course.date).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-100">
                    {course.title}
                  </h3>
                  <p className="text-sm text-slate-400">
                    Paid amount: ₹{course.final?.toLocaleString("en-IN")}
                  </p>
                  <p className="text-xs text-slate-500">
                    Payment ID: {course.paymentId}
                  </p>
                </div>
                <Button
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/30 hover:from-cyan-400 hover:to-blue-500"
                  onClick={() => downloadReceipt(course)}
                >
                  <ReceiptIndianRupee className="size-4" />
                  Download receipt
                </Button>
              </Motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Dashboard;
