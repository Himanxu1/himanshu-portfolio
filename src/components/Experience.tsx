"use client";
import { Building2, Calendar, MapPin } from "lucide-react";
import { experiences } from "@/utils/experience";

const Experience = () => {
  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Professional Experience
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Building innovative solutions across diverse technology stacks
          </p>
        </div>

        <div className="space-y-6">
          {experiences.map((experience, _index) => (
            <div
              key={experience.Company}
              className="relative p-8 rounded-2xl bg-white/90 backdrop-blur-sm border border-slate-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-blue-100 group-hover:bg-blue-200 transition-colors">
                        <Building2 className="w-5 h-5 text-blue-600" />
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {experience.Company}
                      </h3>
                    </div>
                    <p className="text-xl text-blue-600 font-semibold mb-2">
                      {experience.Position}
                    </p>
                  </div>

                  <div className="flex flex-col lg:items-end gap-3">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Calendar className="w-4 h-4" />
                      <span className="font-medium">{experience.Duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{experience.Location}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
