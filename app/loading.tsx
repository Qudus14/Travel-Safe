import TrueFocus from "@/components/nav-ui/loading";

export default function Loading() {
	return (
		<div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-300 to-blue-200 flex items-center justify-center relative overflow-hidden">
			<TrueFocus
				sentence="Travel Safe"
				manualMode={false}
				blurAmount={5}
				borderColor="blue"
				animationDuration={1}
				pauseBetweenAnimations={1}
				className="custom-class"
				animationSpeed={1}
				colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
			/>
		</div>
	);
}
