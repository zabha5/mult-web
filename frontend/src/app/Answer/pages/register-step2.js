import InputField from "../components/InputField";
import Button from "../components/Button";

export default function RegisterStep2() {
  const handleSubmit = () => {
    alert('Payment submitted! Admin will verify your account.');
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md bg-white p-8 rounded shadow">
        <h2 className="text-2xl font-bold text-center mb-6">Register - Step 2</h2>
        <InputField label="Phone Number" />
        <label className="block mb-2 font-semibold">Select Network</label>
        <select className="w-full border border-gray-300 rounded px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400">
          <option>MTN</option>
          <option>Airtel</option>
        </select>
        <InputField label="Payment Code / Transaction ID" />
        <InputField label="Promo Code (Optional)" />
        <Button className="w-full" onClick={handleSubmit}>Submit Payment</Button>
      </div>
    </div>
  )
}
