import HairlineFigure from "./HairlineFigure";

/** The homepage hero's figure: a task travelling from an AutoCAD plan, through a Revit model and our automation, to issued sheets. */
export default function PipelineFigure({ className }: { className?: string }) {
  return (
    <HairlineFigure
      name="pipeline"
      label="A task travels from an AutoCAD plan to a Revit model, through the automation, and out as issued sheets."
      className={className}
    />
  );
}
