export default function Dashboard() { 
   const stats = [ 
     { label: "Total Posts", value: "24", change: "+4 this month" }, 
     { label: "Monthly Visitors", value: "1.2k", change: "+12%" }, 
     { label: "Comments", value: "156", change: "12 pending" }, 
     { label: "Categories", value: "8", change: "2 new" }, 
   ]; 
 
   return ( 
     <div className="space-y-8"> 
       <div> 
         <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1> 
         <p className="mt-1 text-sm text-gray-500">Welcome back! Here's what's happening with Atribot today.</p> 
       </div> 
 
       <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"> 
         {stats.map((stat) => ( 
           <div key={stat.label} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md"> 
             <p className="text-sm font-medium text-gray-500">{stat.label}</p> 
             <p className="mt-2 text-3xl font-bold text-gray-900">{stat.value}</p> 
             <p className="mt-2 text-xs font-medium text-blue-600">{stat.change}</p> 
           </div> 
         ))} 
       </div> 
 
       <div className="grid grid-cols-1 gap-6 lg:grid-cols-2"> 
         <div className="rounded-xl border border-gray-200 bg-white p-6"> 
           <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Posts</h3> 
           <div className="space-y-4"> 
             {[1, 2, 3].map((i) => ( 
               <div key={i} className="flex items-center justify-between border-b border-gray-50 pb-4 last:border-0 last:pb-0"> 
                 <div> 
                   <p className="text-sm font-medium text-gray-900">Introduction to Arduino Uno</p> 
                   <p className="text-xs text-gray-500">Published on April 26, 2026</p> 
                 </div> 
                 <button className="text-sm font-medium text-blue-600 hover:text-blue-500">Edit</button> 
               </div> 
             ))} 
           </div> 
         </div> 
 
         <div className="rounded-xl border border-gray-200 bg-white p-6"> 
           <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3> 
           <div className="grid grid-cols-2 gap-4"> 
             <button className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 p-4 transition-colors hover:border-blue-400 hover:bg-blue-50"> 
               <div className="text-sm font-medium text-gray-900">New Post</div> 
             </button> 
             <button className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 p-4 transition-colors hover:border-blue-400 hover:bg-blue-50"> 
               <div className="text-sm font-medium text-gray-900">Upload Image</div> 
             </button> 
           </div> 
         </div> 
       </div> 
     </div> 
   ); 
 }
