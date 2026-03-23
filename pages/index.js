import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function ArcadeSite() {
  const [tickets, setTickets] = useState(1);
  const [email, setEmail] = useState("");

  const handlePurchase = () => {
    alert(`Thank you! You purchased ${tickets} ticket(s). Confirmation sent to ${email}`);
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-center mb-6"
      >
        Arcade Fun Center
      </motion.h1>

      <p className="text-center text-lg mb-10">
        Come play classic and modern arcade games! Book your tickets online now.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <Card className="rounded-2xl">
          <CardContent className="p-4">
            <h2 className="text-xl font-semibold mb-2">Classic Games</h2>
            <p>Pac-Man, pinball, skee-ball, and more!</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardContent className="p-4">
            <h2 className="text-xl font-semibold mb-2">Modern Arcade</h2>
            <p>VR games, simulators, and multiplayer fun.</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardContent className="p-4">
            <h2 className="text-xl font-semibold mb-2">Food & Drinks</h2>
            <p>Snacks, milkshakes, and a place to chill between games.</p>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-md mx-auto bg-gray-900 p-6 rounded-2xl">
        <h2 className="text-2xl font-semibold mb-4 text-center">Purchase Tickets</h2>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="p-2 rounded text-black w-full mb-4"
        />
        <div className="flex items-center justify-between mb-4">
          <span>Tickets:</span>
          <input
            type="number"
            min={1}
            value={tickets}
            onChange={(e) => setTickets(parseInt(e.target.value))}
            className="p-2 rounded text-black w-20"
          />
        </div>
        <Button className="w-full rounded-2xl" onClick={handlePurchase}>
          Buy Tickets
        </Button>
      </div>
    </div>
  );
}
