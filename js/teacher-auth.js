// WASSLA — TEACHER DASHBOARD PROTECTION

(async function protectTeacherDashboard() {
    "use strict";
document.documentElement.style.visibility = "hidden";
    const supabase = window.wasslaSupabase;

    if (!supabase) {
        alert("Connection error. Please try again.");
        window.location.replace("index.html");
        return;
    }

    try {
        // 1. Verify authenticated user
        const { data: userData, error: userError } =
            await supabase.auth.getUser();

        if (userError || !userData.user) {
            window.location.replace("index.html");
            return;
        }

        // 2. Get teacher profile
        const { data: profile, error: profileError } =
            await supabase
                .from("profiles")
                .select("id, full_name, role, status")
                .eq("id", userData.user.id)
                .maybeSingle();

        if (profileError) throw profileError;

        // 3. Verify role and approval
        if (
            !profile ||
            profile.role !== "teacher" ||
            profile.status !== "approved"
        ) {
            await supabase.auth.signOut();
            alert("Access denied. An approved teacher account is required.");
            window.location.replace("index.html");
            return;
        }

        // 4. Save authenticated teacher information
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
        window.location.replace("index.html");
    }
})();
