"use server";

import { type Provider } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const loginWithGithub = async () => {
    const supabase = await createClient();
    const provider = "github" as Provider;

    const { data, error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
            redirectTo: "http://localhost:3000/auth/callback",
        },
    });

    if (error) {
        console.error(error);
    }

    if (data.url) {
        redirect(data.url);
    }
};

export const signOut = async () => {
    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect("/");
};

export const getLoggedUser = async () => {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();

    if (error) {
        console.error(error);
    }

    return data.user;
};
