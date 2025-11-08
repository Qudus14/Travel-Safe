import { Button } from "../ui/button";
import { Info } from "lucide-react";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "../ui/table";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "../ui/dialog";
import RoomDailog from "@/components/home-ui/room-dailog";
import { DatePicker } from "../ui/date-picker";

const invoices = [
	{
		invoice: "Stanard kings room 1",
		paymentStatus: "Paid",
		totalAmount: "$250.00",
		paymentMethod: "Credit Card",
	},
	{
		invoice: "Stanard kings room 2",
		paymentStatus: "Pending",
		totalAmount: "$150.00",
		paymentMethod: "PayPal",
	},
	{
		invoice: "Stanard kings room 3",
		paymentStatus: "Unpaid",
		totalAmount: "$350.00",
		paymentMethod: "Bank Transfer",
	},
	{
		invoice: "Standard kings room 4",
		paymentStatus: "Paid",
		totalAmount: "$450.00",
		paymentMethod: "Credit Card",
	},
	{
		invoice: "Stanard kings room 5",
		paymentStatus: "Paid",
		totalAmount: "$550.00",
		paymentMethod: "PayPal",
	},
	{
		invoice: "Stanard kings room 6",
		paymentStatus: "Pending",
		totalAmount: "$200.00",
		paymentMethod: "Bank Transfer",
	},
	{
		invoice: "Stanard kings room 7",
		paymentStatus: "Unpaid",
		totalAmount: "$300.00",
		paymentMethod: "Credit Card",
	},
];

export function Rooms() {
	return (
		<div className="flex-col h-full bg-slate-100 md:py-7 py-3 md:p-4 p-2 md:px-14 px-5">
			<p className="text-gray-600 text-xl font-semibold">Select your choice</p>
			<div className="space-x-3 flex py-1 text-sm">
				<Info color="#b91c1c" size={25} />
				<p className="text-red-700 font-semibold">
					Select dates to see property`s availability and prices (may include
					Genius rates)
				</p>
			</div>

			<div className="md:w-3/4 w-full border-yellow-300 border-4 rounded-md">
				<form className="flex flex-col md:flex-row space-y-1 md:space-y-0 md:space-x-1 bg-yellow-300">
					<DatePicker />
					{/* <ComboBox /> */}
					<Button
						type="submit"
						className="bg-blue-600 text-base font-semibold hover:bg-blue-500/90">
						Search
					</Button>
				</form>
			</div>

			<div className="py-3">
				<Table className="rounded-md ">
					<TableHeader className="bg-blue-500 hover:bg-blue-500">
						<TableRow>
							<TableHead className="w-[100px] font-semibold text-sm text-white border-r">
								Room Type
							</TableHead>
							<TableHead className="font-semibold text-sm text-white border-r">
								Number of guests
							</TableHead>
							<TableHead></TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{invoices.map((invoice) => (
							<TableRow key={invoice.invoice}>
								<TableCell className="font-medium w-3/5 border-r">
									<Dialog>
										<DialogTrigger asChild>
											<div className="flex-col cursor-pointer">
												<p className="text-blue-500 text-base font-semibold underline hover:no-underline">
													{invoice.invoice}
												</p>
												<p className="text-sm text-gray-600">
													{invoice.paymentMethod}
												</p>
											</div>
										</DialogTrigger>
										<DialogContent className="flex flex-col max-h-[90vh] sm:max-w-[600px] lg:max-w-[1000px]">
											<DialogHeader className="flex-shrink-0">
												<DialogTitle className="text-blue-500 text-lg font-semibold">
													{invoice.invoice}
												</DialogTitle>
											</DialogHeader>

											{/* Scrollable content area */}
											<div className="flex-1 overflow-y-auto pr-2 -mr-2">
												<RoomDailog />
											</div>
										</DialogContent>
									</Dialog>
								</TableCell>
								<TableCell className="border-r w-3/12">
									{invoice.paymentStatus}
								</TableCell>
								<TableCell className="justify-start w-3/12">
									<Button
										type="submit"
										className="bg-blue-600 text-base font-semibold hover:bg-blue-500/90">
										{invoice.totalAmount}
									</Button>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</div>

			<div className="justify-self-end p-2">
				<p className="bg-blue-500 rounded-md cursor-pointer p-2 border-none hover:bg-blue-500/95 text-white text-sm font-semibold hover:text-white">
					See availability
				</p>
			</div>
		</div>
	);
}
