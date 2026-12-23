
// WASSLA — TEACHER DASHBOARD PROTECTION

window.wasslaTeacherReady = (async function protectTeacherDashboard() {
    "use strict";

    document.documentElement.style.visibility = "hidden";

    const supabase = window.wasslaSupabase;

    function redirectToLogin() {
        window.location.replace("index.html");
    }

    if (!supabase) {
        alert("Connection error. Please try again.");
        redirectToLogin();
        return;
    }

    try {
        const { data: userData, error: userError } =
            await supabase.auth.getUser();

        if (userError || !userData.user) {
            redirectToLogin();
            return;
        }

        const { data: profile, error: profileError } =
            await supabase
                .from("profiles")
                .select("id, full_name, role, status")
                .eq("id", userData.user.id)
                .maybeSingle();

        if (profileError) throw profileError;

        if (
            !profile ||
            profile.role !== "teacher" ||
            profile.status !== "approved"
        ) {
            await supabase.auth.signOut();
            alert("Access denied. Approved teacher account required.");
            redirectToLogin();
            return;
        }

        window.wasslaTeacher = {
            id: profile.id,
            name: profile.full_name,
            email: userData.user.email
        };

        console.log("Wassla: Teacher access verified.");

        document.documentElement.style.visibility = "visible";

    } catch (error) {
        console.error("Teacher protection error:", error);
        alert("Unable to verify your account. Please sign in again.");
        await supabase.auth.signOut();
        redirectToLogin();
    }
   // REAL SUPABASE LOGOUT
const logoutButton = document.getElementById("teacher-logout");

if (logoutButton) {
    logoutButton.addEventListener("click", async () => {
        logoutButton.disabled = true;

        try {
            const { error } = await supabase.auth.signOut();

            if (error) throw error;

            window.wasslaTeacher = null;
            window.location.replace("index.html");

        } catch (error) {
            console.error("Logout error:", error);
            alert("Unable to sign out. Please try again.");
            logoutButton.disabled = false;
        }
    });
} 
})();
