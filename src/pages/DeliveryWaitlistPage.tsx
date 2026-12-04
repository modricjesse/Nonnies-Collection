import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MapPin, Truck } from 'lucide-react';
import { DEPARTMENTS, NIGERIA_ZONES, STORE_INFO } from '../data/catalog';
import {
  type WaitlistFormInput,
  validateWaitlistSubmission,
} from '../utils/catalogLogic';

const INITIAL_FORM: WaitlistFormInput = {
  fullName: '',
  phone: '',
  state: 'Delta',
  zoneId: 'south-south',
  preferredDepartment: 'skincare',
};

export function DeliveryWaitlistPage() {
  const [form, setForm] = useState<WaitlistFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof WaitlistFormInput, string>>>({});
  const [registrations, setRegistrations] = useState<
    Array<WaitlistFormInput & { id: string; registeredAt: string }>
  >([]);

  const selectedZone = NIGERIA_ZONES.find((z) => z.id === form.zoneId) ?? NIGERIA_ZONES[0];

  const handleZoneChange = (zoneId: string) => {
    const zone = NIGERIA_ZONES.find((z) => z.id === zoneId) ?? NIGERIA_ZONES[0];
    setForm((prev) => ({
      ...prev,
      zoneId,
      state: zone.states[0] ?? '',
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateWaitlistSubmission(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setRegistrations((prev) => [
      {
        ...form,
        id: `NC-${1040 + prev.length + 1}`,
        registeredAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
      ...prev,
    ]);
    setForm((prev) => ({
      ...prev,
      fullName: '',
      phone: '',
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="space-y-2 max-w-3xl pb-6 border-b border-[#EFE0E5]">
        <p className="text-sm font-semibold text-[#C81E68]">Nationwide Nigeria Expansion</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#23141C]">
          Doorstep Delivery Across Nigeria — Launching Soon
        </h1>
        <p className="text-sm sm:text-base text-[#5A424E] leading-relaxed">
          Right now, you can browse our full shelves online and visit us at {STORE_INFO.address}.
          Very soon, we are launching nationwide delivery across all 6 Nigerian geopolitical zones—join
          the early list to get notified first in your state!
        </p>
      </div>

      {/* Main Split: 6 Geopolitical Zones Roadmap + Registration Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: 6 Nigerian Geopolitical Zones Rollout */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-display text-2xl font-bold text-[#23141C]">
            Our 6-Zone Nigeria Rollout Plan
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {NIGERIA_ZONES.map((zone) => (
              <div
                key={zone.id}
                className={`p-5 rounded-2xl border ${
                  zone.flagship
                    ? 'bg-[#FDF1F5] border-[#E7B5CA]'
                    : 'bg-white border-[#EFE0E5]'
                } space-y-2`}
              >
                <p className="text-xs font-semibold text-[#C81E68]">
                  {zone.flagship ? 'Flagship Dispatch Hub' : 'Planned Regional Zone'}
                </p>
                <h3 className="font-display text-lg font-bold text-[#23141C]">{zone.name}</h3>
                <p className="text-xs text-[#664D59]">{zone.states.join(' · ')}</p>
                <p className="text-xs font-medium text-[#4A153B] pt-1">{zone.deliveryPhase}</p>
                <p className="text-xs text-[#5A424E] leading-relaxed">{zone.beautyFocus}</p>
              </div>
            ))}
          </div>

          <div className="p-5 rounded-2xl bg-[#FDF5ED] border border-[#F3DFCC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-display text-base font-bold text-[#23141C]">
                In Delta State right now?
              </p>
              <p className="text-xs text-[#5A424E]">
                Walk straight into {STORE_INFO.shortAddress} and pick up your Beauty Bag today.
              </p>
            </div>
            <Link
              to="/locate-us"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#D97724] hover:bg-[#B86117] text-white text-xs font-semibold whitespace-nowrap shrink-0"
            >
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Locate Our Shop</span>
            </Link>
          </div>
        </div>

        {/* Right: Validated Waitlist Form */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-[#EFE0E5] rounded-3xl p-6 sm:p-7 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FDF1F5] text-[#C81E68] flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-[#23141C]">
                  Get Delivery Launch Alerts
                </h2>
                <p className="text-xs text-[#664D59]">
                  No account or password needed — just your state &amp; Nigerian phone
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="waitlist-name"
                  className="block text-xs font-semibold text-[#4A153B] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="waitlist-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
                  placeholder="e.g. Chidinma Okafor"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFDFB] border border-[#E5CED7] text-sm text-[#23141C] focus:border-[#C81E68] focus:outline-none"
                />
                {errors.fullName && (
                  <p role="alert" className="mt-1 text-xs text-[#B91C1C]">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="waitlist-phone"
                  className="block text-xs font-semibold text-[#4A153B] mb-1.5"
                >
                  Nigerian Phone / WhatsApp Number
                </label>
                <input
                  id="waitlist-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                  placeholder="e.g. 0803 123 4567"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFDFB] border border-[#E5CED7] text-sm text-[#23141C] focus:border-[#C81E68] focus:outline-none"
                />
                {errors.phone && (
                  <p role="alert" className="mt-1 text-xs text-[#B91C1C]">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="waitlist-zone"
                    className="block text-xs font-semibold text-[#4A153B] mb-1.5"
                  >
                    Geopolitical Zone
                  </label>
                  <select
                    id="waitlist-zone"
                    value={form.zoneId}
                    onChange={(e) => handleZoneChange(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#FFFDFB] border border-[#E5CED7] text-sm text-[#23141C] focus:border-[#C81E68] focus:outline-none"
                  >
                    {NIGERIA_ZONES.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.name.replace(' (Flagship Home)', '')}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="waitlist-state"
                    className="block text-xs font-semibold text-[#4A153B] mb-1.5"
                  >
                    State in Nigeria
                  </label>
                  <select
                    id="waitlist-state"
                    value={form.state}
                    onChange={(e) => setForm((prev) => ({ ...prev, state: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#FFFDFB] border border-[#E5CED7] text-sm text-[#23141C] focus:border-[#C81E68] focus:outline-none"
                  >
                    {selectedZone.states.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="waitlist-dept"
                  className="block text-xs font-semibold text-[#4A153B] mb-1.5"
                >
                  What Do You Shop Most?
                </label>
                <select
                  id="waitlist-dept"
                  value={form.preferredDepartment}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, preferredDepartment: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFDFB] border border-[#E5CED7] text-sm text-[#23141C] focus:border-[#C81E68] focus:outline-none"
                >
                  {DEPARTMENTS.map((d) => (
                    <option key={d.slug} value={d.slug}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-5 rounded-xl bg-[#C81E68] hover:bg-[#A01451] text-white text-sm font-semibold transition-colors"
              >
                Notify Me When Delivery Launches
              </button>
            </form>
          </div>

          {/* Registered Confirmation Receipt */}
          {registrations.length > 0 && (
            <div
              role="status"
              className="bg-[#FDF4F6] border border-[#E9C1D3] rounded-2xl p-5 space-y-3"
            >
              <div className="flex items-center gap-2 text-[#4A153B] font-semibold text-sm">
                <CheckCircle2 className="w-4 h-4 text-[#C81E68]" aria-hidden="true" />
                <span>You are on the Nigeria Delivery Early List!</span>
              </div>
              <div className="space-y-2">
                {registrations.map((reg) => (
                  <div
                    key={reg.id}
                    className="p-3 rounded-xl bg-white border border-[#EFE0E5] text-xs space-y-0.5"
                  >
                    <p className="font-semibold text-[#23141C]">
                      {reg.id} · {reg.fullName}
                    </p>
                    <p className="text-[#664D59]">
                      {reg.state} ({reg.zoneId}) · {reg.phone}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
