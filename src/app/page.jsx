'use client'
import React,{ useState, useEffect, useContext} from "react";
import { IoIosCloudy } from "react-icons/io";
import { GiBalloons } from "react-icons/gi";
import Butons from "@/components/butons";
import { FaHeart } from "react-icons/fa";
import { AlertContext } from "@/context/alert";

const Home = () => {
  const [message, setMessage] = useState("Me encantaría que este cariño que siento por ti crezca… ¿podriamos iintentar ser mas que amigos?");
  const { setAlert } = useContext(AlertContext)
  const [desabled, setDisabled] = useState(false);

  function onDo(response) {
    if (response === "Si") {
      setMessage("Eres mi sol, mi luna y todas mis estrellas");
      setDisabled(true);
    }
    if (response === "No") {
      setAlert({
        title: "¿Cómo que no?",
        message: "Acaso no te he enamorado suficientemente todavía...",
        messageAction: "Di que si",
        action: true
      })
    }
  }

  useEffect(() => {
    setMessage("Me encantaría que este cariño que siento por ti crezca… ¿podriamos iintentar ser mas que amigos?");
  }, []);

  return (
    <div className="h-full w-full flex flex-col items-center justify-center p-2">
      <div className="flex flex-col items-center justify-center bg-white/10 w-full py-5 rounded-xl">
        <div className="flex items-center justify-center gap-1">
          <IoIosCloudy size={30} />
          <GiBalloons size={35} className="text-pink-800" />
          <GiBalloons size={35} className="text-pink-800" />
          <IoIosCloudy size={30} />
        </div>
        <h1 className="text-3xl font-extrabold neon-pink text-pink-100 uppercase text-center w-[90%]">{message}</h1>
        <div className="flex items-center justify-center gap-1">
          <IoIosCloudy size={30} />
          <GiBalloons size={35} className="text-pink-800" />
          <GiBalloons size={35} className="text-pink-800" />
          <IoIosCloudy size={30} />
        </div>
      </div>
      <div className="flex flex-col gap-4 mt-4">
        <Butons label={`I love`} className="bg-pink-800" onDo={() => onDo("Si")} icon={<FaHeart size={20} className="text-red-800" />} />
        {/* <Butons label="No, gracias"  onDo={() => onDo("No")} desabled={desabled} /> */}
      </div>
    </div >
  )
};

export default Home;