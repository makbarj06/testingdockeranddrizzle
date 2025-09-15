import { getAllBaju } from "../../../lib/action/action";

export default async function CekBaju() {
  const result = await getAllBaju();
  if (!result.success) {
    return <div className="">error</div>;
  }

  const dataBaju = result.data;

  return (
    <div className="">
      <div className="">
        {dataBaju?.map((baju) => (
          <div className="" key={baju.id}>
            {baju.kodeBarang}
          </div>
        ))}
      </div>
    </div>
  );
}
