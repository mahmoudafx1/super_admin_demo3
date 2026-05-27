import React, { useEffect, useState } from 'react';
import { Check, X, Clock, MapPin, Tag, User, DollarSign, Building2 } from 'lucide-react';
import {
    getServicesByStatus,
    approveService,
    rejectService
} from "../../API/servicesApi";


const Services = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getServicesByStatus("PENDING_APPROVAL")
            .then((res) => {
                setServices(res?.data?.data || []);
            })
            .catch(console.log)
            .finally(() => setLoading(false));
    }, []);

    // Approve
    const handleApprove = async (id) => {
        try {
            await approveService(id);

            setServices((prev) =>
                prev.filter((s) => String(s.id) !== String(id))
            );
        } catch (err) {
            console.log(err);
        }
    };

    // Reject
    const handleReject = async (id) => {
        try {
            await rejectService(id, "No specific reason");

            setServices((prev) =>
                prev.filter((service) => service.id !== id)
            );
        } catch (err) {
            console.log("Error details:", err);
        }
    };

    if (loading) {
        return (
            <div className="p-10 text-center text-gray-500">
                Loading services...
            </div>
        );
    }

    return (
        <div className="p-[30px] bg-[#fcfcfc] min-h-screen animate-[fadeIn_0.4s_ease-in]">

            {/* Header */}
            <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
                <div className="flex items-center gap-4">
                    <div className="rounded-2xl bg-green-500 p-3 text-white shadow-sm">
                        <Building2 size={22} />
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">
                            Pending <span className="text-[#10b981]">Services</span>
                        </h2>
                        <p className="text-sm text-slate-500">
                            Manage and review submitted services
                        </p>
                    </div>
                </div>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-[24px]">
                {services.map((service) => (
                    <div
                        key={service.id}
                        className="bg-white rounded-[24px] overflow-hidden border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_30px_rgba(0,0,0,0.1)] transition-all"
                    >
                        {/* Image */}
                        <div className="h-[180px] w-full relative">
                            <img
                                src={service.image_url || "https://via.placeholder.com/400"}
                                alt={service.name}
                                className="w-full h-full object-cover"
                            />

                            <div className="absolute top-[15px] left-[15px] bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-[11px] font-[700] uppercase tracking-wide flex items-center gap-1">
                                <Tag size={12} />
                                {service.category?.name || "No Category"}
                            </div>

                            <div className="absolute top-[15px] right-[15px] bg-amber-500 text-white px-3 py-1 rounded-lg text-[11px] font-[700]">
                                {service.status}
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-[20px]">

                            <div className="mb-2">
                                <h3 className="text-[18px] font-[700] text-[#1e293b]">
                                    {service.name}
                                </h3>

                                <p className="text-[13px] text-[#64748b] mt-1">
                                    {service.branch?.business_name || "Unknown Branch"}
                                </p>
                            </div>

                            <p className="text-[14px] text-[#475569] mb-[20px] line-clamp-2">
                                {service.description}
                            </p>

                            {/* Details */}
                            <div className="grid grid-cols-2 gap-y-3 gap-x-2 mb-[20px]">

                                <div className="flex items-center gap-2 text-[12px] text-[#64748b]">
                                    <span size={14} className="text-[#a855f7] font-medium">EGP</span>
                                    {service.price}
                                </div>

                                <div className="flex items-center gap-2 text-[12px] text-[#64748b]">
                                    <Clock size={14} className="text-[#a855f7]" />
                                    {service.duration_minutes} min
                                </div>

                                <div className="flex items-center gap-2 text-[12px] text-[#64748b]">
                                    <MapPin size={14} className="text-[#a855f7]" />
                                    {service.branch?.status || "N/A"}
                                </div>

                                <div className="flex items-center gap-2 text-[12px] text-[#64748b]">
                                    <User size={14} className="text-[#a855f7]" />
                                    {service.branch?.owner_name || "N/A"}
                                </div>

                            </div>

                            {/* Actions */}
                            <div className="flex gap-2 pt-[15px] border-t border-gray-100">

                                <button
                                    onClick={() => handleApprove(service.id)}
                                    className="flex-1 bg-[#10b981] hover:bg-[#059669] text-white py-[10px] rounded-[12px] font-[600] text-[13px] flex items-center justify-center transition-all"
                                >
                                    <Check size={16} className="mr-2" /> Approve
                                </button>

                                <button
                                    onClick={() => handleReject(service.id)}

                                    className="flex-1 bg-white hover:bg-red-50 text-[#ef4444] border border-[#ef4444] py-[10px] rounded-[12px] font-[600] text-[13px] flex items-center justify-center transition-all"
                                >
                                    <X size={16} className="mr-2" /> Reject
                                </button>

                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Services;