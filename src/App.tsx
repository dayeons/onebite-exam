import "./App.css";
import { Button } from "./components/ui/button";
import { cn } from "@/lib/utils";
import { Input } from "./components/ui/input";
import { Textarea } from "./components/ui/textarea";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner";

function App() {
  const isActive = true;
  return (
    <div className="p-5">
      <Toaster />

      <Textarea />
      <Input placeholder="..." />

      <Button
        onClick={() => {
          toast("토스트 메시지", { position: "top-center" });
        }}
      >
        버튼!
      </Button>
      <Button variant={"destructive"}>버튼</Button>
      <Button variant={"ghost"}>버튼</Button>
      <Button variant={"link"}>버튼</Button>
      <Button variant={"outline"}>버튼</Button>
      <Button variant={"secondary"}>버튼</Button>

      <h1 className="text-3xl font-bold underline">Hello world!</h1>
      <Button className={cn(isActive ? "text-green-600" : "text-red-600")}>
        Click me
      </Button>
    </div>
  );
}

export default App;
