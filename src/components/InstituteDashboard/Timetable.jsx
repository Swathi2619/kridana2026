import React, { useEffect, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";

import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  doc,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore";
import { auth, db } from "../../firebase";
import { onAuthStateChanged } from "firebase/auth";

export default function ClassTime() {
  const [instituteId, setInstituteId] = useState("");
  const [trainers, setTrainers] = useState([]);
  const [students, setStudents] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    date: "",
    time: "",
    category: "",
    session: "",
    trainerId: "",
    students: [],
  });

  /* ---------------- AUTH ---------------- */
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) setInstituteId(user.uid);
    });
    return () => unsub();
  }, []);

  /* ---------------- LOAD DATA ---------------- */
  useEffect(() => {
    if (!instituteId) return;

    const loadData = async () => {
      const trainerSnap = await getDocs(
        query(
          collection(db, "InstituteTrainers"),
          where("instituteId", "==", instituteId)
        )
      );
      setTrainers(trainerSnap.docs.map((d) => ({ id: d.id, ...d.data() })));

      const studentSnap = await getDocs(
        query(
          collection(db, "students"),
          where("instituteId", "==", instituteId)
        )
      );
      setStudents(studentSnap.docs.map((d) => ({ id: d.id, ...d.data() })));

      const timetableSnap = await getDocs(
        collection(db, "institutes", instituteId, "timetable")
      );

      setSchedule(timetableSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
    };

    loadData();
  }, [instituteId]);

  /* ---------------- SAVE ---------------- */
  const saveClass = async () => {
    if (
      !form.category ||
      !form.trainerId ||
      !form.session ||
      form.students.length === 0
    ) {
      alert("Please fill all fields");
      return;
    }

    const trainer = trainers.find((t) => t.id === form.trainerId);

    const startDateTime = new Date(`${form.date}T${form.time}`);
    const endDateTime = new Date(startDateTime);
    endDateTime.setHours(endDateTime.getHours() + 1);

    const payload = {
      title: form.category,
      start: startDateTime,
      end: endDateTime,
      trainerId: trainer.id,
      trainerName: trainer.firstName,
      session: form.session,
      students: form.students,
      updatedAt: serverTimestamp(),
    };

    if (editId) {
      await updateDoc(
        doc(db, "institutes", instituteId, "timetable", editId),
        payload
      );
    } else {
      await addDoc(
        collection(db, "institutes", instituteId, "timetable"),
        {
          ...payload,
          createdAt: serverTimestamp(),
        }
      );
    }

    setShowModal(false);
    window.location.reload();
  };

  /* ---------------- FORMAT EVENTS ---------------- */
  const events = schedule.map((s) => ({
    id: s.id,
    title: `${s.title} • ${s.trainerName}`,
    start: s.start?.toDate ? s.start.toDate() : s.start,
    end: s.end?.toDate ? s.end.toDate() : s.end,
  }));

  return (
    <div className="bg-white dark:bg-gray-900 p-4 rounded-lg min-h-screen">
<FullCalendar
  plugins={[
    dayGridPlugin,
    timeGridPlugin,
    interactionPlugin,
    listPlugin,
  ]}
  initialView="timeGridWeek"
  headerToolbar={{
    left: "prev,next today",
    center: "title",
    right: "timeGridDay,timeGridWeek,dayGridMonth,listYear",
  }}

dayHeaderContent={(args) => {
  const date = args.date;

  const dayNumber = date.getDate();
  const weekday = date.toLocaleDateString("en-US", {
    weekday: "short",
  });

  return (
    <div className="flex items-center justify-center gap-2 py-2">
      <span className="text-2xl font-bold text-gray-900">
        {dayNumber}
      </span>
      <span className="text-sm text-gray-500 font-medium">
        {weekday}
      </span>
    </div>
  );
}}
  allDaySlot={false}
  events={events}
/>

      {/* ---------- MODAL ---------- */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded w-[360px] space-y-3">
            <h3 className="text-lg font-bold">
              {editId ? "Edit Class" : "Add Class"}
            </h3>

            <input
              className="w-full border p-2"
              placeholder="Category"
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value })
              }
            />

            <select
              className="w-full border p-2"
              value={form.session}
              onChange={(e) =>
                setForm({ ...form, session: e.target.value })
              }
            >
              <option value="">Sessions</option>
              <option>Morning</option>
              <option>Afternoon</option>
              <option>Evening</option>
            </select>

            <select
              className="w-full border p-2"
              value={form.trainerId}
              onChange={(e) =>
                setForm({ ...form, trainerId: e.target.value })
              }
            >
              <option value="">Select Trainer</option>
              {trainers.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.firstName}
                </option>
              ))}
            </select>

            <select
              multiple
              className="w-full border p-2 h-28"
              value={form.students}
              onChange={(e) =>
                setForm({
                  ...form,
                  students: Array.from(e.target.selectedOptions).map(
                    (o) => o.value
                  ),
                })
              }
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.firstName}
                </option>
              ))}
            </select>

            <button
              onClick={saveClass}
              className="bg-green-600 text-white w-full py-2 rounded"
            >
              {editId ? "Update Class" : "Save Class"}
            </button>

            <button
              onClick={() => setShowModal(false)}
              className="w-full text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}