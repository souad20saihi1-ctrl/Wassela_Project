
document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const supabase = window.wasslaSupabase;
    const teacherForm = document.getElementById("form-teacher-login");

    if (!supabase || !teacherForm) {
        console.error("Wassla Auth initialization failed.");
        return;
    }

    teacherForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.getElementById("teacher-email").value.trim();
        const password = document.getElementById("teacher-password").value;
        const submitButton = teacherForm.querySelector('button[type="submit"]');

        submitButton.disabled = true;
        submitButton.textContent = "Signing in...";

        try {
            // 1. Authenticate teacher
            const { data: loginData, error: loginError } =
                await supabase.auth.signInWithPassword({
                    email,
                    password
                });

            if (loginError) throw loginError;

            // 2. Verify teacher profile
            const { data: profile, error: profileError } = await supabase
                .from("profiles")
                .select("id, full_name, role, status")
                .eq("id", loginData.user.id)
                .maybeSingle();

            if (profileError) throw profileError;

            if (!profile) {
                await supabase.auth.signOut();
                throw new Error("No profile found. Contact administration.");
            }

            if (profile.role !== "teacher") {
                await supabase.auth.signOut();
                throw new Error("This account is not a teacher account.");
            }

            if (profile.status !== "approved") {
                await supabase.auth.signOut();

                if (profile.status === "pending") {
                    throw new Error("Your teacher account is awaiting approval.");
                }

                throw new Error("Your teacher account is not approved.");
            }

            // 3. Access granted
            window.location.replace("teacher.html");

        } catch (error) {
            console.error("Teacher login error:", error);

            alert(error.message || "Login failed. Please try again.");

            submitButton.disabled = false;
            submitButton.textContent = "دخول لوحة الأستاذ";
        }
    });
});
