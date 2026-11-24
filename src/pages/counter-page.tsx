import { Button } from "@/components/ui/button";
import { useCountStore } from "@/store/count";

export default function CouterPage() {
  const { count, increase, decrease } = useCountStore();

  return (
    <div>
      <h1 className="text-2xl font-bold">counter</h1>
      <div>{count}</div>
      <div>
        <Button onClick={increase}>+</Button>
        <Button onClick={decrease}>-</Button>
      </div>
    </div>
  );
}
