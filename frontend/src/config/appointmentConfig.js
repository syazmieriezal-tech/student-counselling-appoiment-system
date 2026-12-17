// Student Counselling Appointment System
// Appointment Management Configuration

export const appointmentConfig = {
    systemName: "Student Counselling Appointment System",
    defaultStatus: "Pending",
    enabledFeatures: [
        "viewAppointments",
        "updateAppointment",
        "deleteAppointment",
        "studentProfile",
        "sortByFaculty",
        "sortByMatricNumber"
    ],
    requireAuthentication: true,
    recordsPerPage: 10
};