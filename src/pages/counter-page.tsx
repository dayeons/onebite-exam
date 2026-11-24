import Controller from "@/components/counter/controller";
import Viewer from "@/components/counter/viewer";

export default function CouterPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">counter</h1>
      <Viewer />
      <Controller />
    </div>
  );
}
