"use client";

import { User } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";

interface DiscordUser {
  id: string;
  username: string;
  global_name: string | null;
  avatar_url: string | null;
}

interface StaffMemberProps {
  name: string;
  discordId: string;
  description?: string;
}

function useDiscordUser(discordId: string) {
  const [user, setUser] = useState<DiscordUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!discordId) {
      setLoading(false);
      return;
    }
    const apiUrl = process.env.NEXT_PUBLIC_BOT_API_URL || "http://localhost:8080";
    fetch(`${apiUrl}/api/user/${discordId}`)
      .then(res => res.json())
      .then(data => {
        if (data) setUser(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch discord user", err);
        setLoading(false);
      });
  }, [discordId]);

  return { user, loading };
}

const StaffProfile = ({ name, discordId, description, showRoleDesc, horizontal = false }: StaffMemberProps & { showRoleDesc?: string, horizontal?: boolean }) => {
  const { user, loading } = useDiscordUser(discordId);
  const displayName = user?.global_name || user?.username || name;
  const avatarUrl = user?.avatar_url || "/img/default-avatar.png";

  if (horizontal) {
    return (
      <div className="flex items-center gap-4 group">
        <div className="relative w-12 h-12 rounded-full border border-white/10 overflow-hidden bg-white/5 shrink-0 flex items-center justify-center">
          {!loading && avatarUrl !== "/img/default-avatar.png" ? (
            <Image src={avatarUrl} alt={displayName} fill className="object-cover" />
          ) : (
            <User className="w-1/2 h-1/2 text-white/20" strokeWidth={1.5} />
          )}
        </div>
        <div className="flex flex-col text-left">
          <h4 className="text-sm font-bold text-white tracking-wide">{displayName}</h4>
          {description && <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mt-0.5">{description}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center text-center w-full group">
      <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full border border-white/10 overflow-hidden bg-white/5 mb-4">
        {!loading && avatarUrl !== "/img/default-avatar.png" ? (
          <Image src={avatarUrl} alt={displayName} fill className="object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-white/5">
            <User className="w-1/2 h-1/2 text-white/20" strokeWidth={1.5} />
          </div>
        )}
      </div>
      <h4 className="text-lg md:text-xl font-bold text-white tracking-wide mb-1">{displayName}</h4>
      {description && <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3">{description}</p>}
      {showRoleDesc && <p className="text-xs md:text-sm text-zinc-400 max-w-[280px] md:max-w-md leading-relaxed mt-2">{showRoleDesc}</p>}
    </div>
  );
};

export default function StaffClient() {
  return (
    <div className="relative w-full bg-[#0a0a0a] min-h-screen pb-32 pt-28 md:pt-40 text-white font-sans overflow-hidden">

      <div className="relative z-20 max-w-7xl mx-auto px-4 md:px-12 mb-20 md:mb-32 text-center">
        <div>
          <p className="text-zinc-500 font-bold tracking-[0.3em] text-xs uppercase mb-6">
            Organization Chart
          </p>
          <h1 className="text-white font-black text-4xl sm:text-5xl md:text-6xl tracking-tighter mb-4 md:mb-8 leading-none uppercase">
            Staff Structure
          </h1>
          <p className="text-zinc-400 font-medium text-xs md:text-sm lg:text-lg leading-relaxed max-w-2xl mx-auto px-4 md:px-0">
            The organizational structure and roles that ensure the 4Fun clan continues to grow and stays organized.
          </p>
        </div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-8">

        {/* LEADERSHIP TREE */}
        <div className="flex flex-col items-center relative">

          <RoleCard
            title="OWNER"
            desc="The highest decision makers and founders of the clan."
            members={[
              { name: "4Vo1d", discordId: "877885373152362528", description: "Owner" },
              { name: "4Belial", discordId: "280009332127432704", description: "Owner" },
              { name: "4Ciwa", discordId: "573939052785434636", description: "Owner" }
            ]}
          />

          <TreeLine />

          <RoleCard
            title="CO-OWNER"
            desc="Assists the Owner in making decisions and directing the clan."
            members={[]}
          />

          <TreeLine />

          <RoleCard
            title="ADMIN"
            desc="Oversees daily clan operations and keeps the staff team coordinated."
            members={[]}
          />

          <TreeLine />

          <RoleCard
            title="STAFF"
            desc="Handles day-to-day clan operations and supports the community."
            members={[
              { name: "4moca", discordId: "1313494943456821320", description: "Staff" }
            ]}
          />

        </div>

        {/* SEPARATOR */}
        <div className="w-full h-px bg-white/5 my-24 md:my-32"></div>

        {/* DIVISION MANAGEMENT */}
        <div className="mb-16 md:mb-20 text-center">
          <div>
            <p className="text-zinc-500 font-bold tracking-[0.3em] text-[10px] md:text-xs uppercase mb-4">
              Specialized Units
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tighter uppercase mb-6">
              Division Management
            </h2>
            <p className="text-zinc-400 font-medium text-xs md:text-sm leading-relaxed max-w-2xl mx-auto px-4">
              Non-staff specialized roles dedicated to organizing, testing, and managing our competitive Darkside division.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:gap-12 w-full max-w-4xl mx-auto relative mb-12">
          <RoleCard
            title="DARKSIDE HANDLER"
            desc="Handling Darkside operations, organizing practice sessions, and managing related recordings."
            members={[]}
          />
        </div>

      </div>
    </div>
  );
}

function RoleCard({ title, desc, members }: { title: string, desc: string, members: StaffMemberProps[] }) {
  const multiple = members.length > 1;

  return (
    <div className={`relative z-10 flex flex-col items-center text-center py-6 px-2 md:p-8 w-full ${multiple ? "max-w-lg md:max-w-3xl" : "max-w-lg"} mx-auto`}>
      <h2 className="text-lg md:text-2xl font-bold uppercase tracking-[0.2em] text-white mb-6 md:mb-10">{title}</h2>

      {members.length > 0 ? (
        <>
          <div className={multiple ? "flex flex-row flex-wrap justify-center gap-6 md:gap-10 w-full" : "flex flex-col w-full"}>
            {members.map((member, i) => (
              multiple ? (
                <div key={i} className="w-28 md:w-36 shrink-0">
                  <StaffProfile {...member} />
                </div>
              ) : (
                <StaffProfile key={i} {...member} showRoleDesc={desc} />
              )
            ))}
          </div>
          {multiple && <p className="text-xs md:text-sm text-zinc-500 max-w-[280px] md:max-w-md leading-relaxed mt-4">{desc}</p>}
        </>
      ) : (
        <div className="w-full flex flex-col items-center opacity-50">
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border border-dashed border-white/30 flex items-center justify-center bg-white/[0.02] mb-4">
            <User className="w-8 h-8 md:w-10 md:h-10 text-white/30" strokeWidth={1.5} />
          </div>
          <p className="text-xs md:text-sm text-zinc-500 max-w-[280px] md:max-w-md leading-relaxed">{desc}</p>
        </div>
      )}
    </div>
  );
}

function TreeLine() {
  return (
    <div className="w-[1px] h-14 bg-white/10" />
  );
}
