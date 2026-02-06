import { useState } from "react";
import Accardion from "./components/Accardion";
import Badges from "./components/Badges";
import Grouped from "./components/Grouped";
import Button from "./components/Button";
import Radio from "./components/Radio";
import DropDown from "./components/DropDown";
import Empty from "./components/Empty";
import Filter from "./components/Filter";
import Uploud from "./components/Uploud";
import Banners from "./components/Banners";
import SideMenu from "./components/SideMenu";
import Stats from "./components/Stats";
import Steps from "./components/Steps";
import Tabs from "./components/Tabs";
import Timeline from "./components/Timeline";
import TextArea from "./components/TextArea";
import Togle from "./components/Togle";
import Toast from "./components/Toast";
import VerticalMenu from "./components/VerticalMenu";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="flex w-300 mx-auto pt-10 gap-5">
        <Accardion />
        <Badges />
        <Grouped />
        <Button />
      </div>
      <div className="w-300 mx-auto pt-10">
        <Radio />
      </div>
      <div className="flex w-300 mx-auto pt-10 gap-5 items-center">
        <DropDown />
        <Empty />
        <Filter />
        <Uploud />
      </div>
      <div className="flex w-300 mx-auto justify-center gap-4 pt-10 items-center" >
        <SideMenu />
        <Banners />
        <Timeline/>
      </div>
<div className="flex w-300 mx-auto gap-4 pt-10 items-center">
        <Stats />
<Steps/>
<Tabs/>
</div>
<div className="flex w-300 mx-auto gap-4 pt-10 items-center">
<TextArea/>
<Togle/>
<Toast/>
<VerticalMenu/>
</div>

    </>
  );
}

export default App;
