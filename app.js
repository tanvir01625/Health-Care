/**
 * CareSync Healthcare Portal - Main Application Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // INITIALIZATION & STATE
    // ==========================================================================
    
    // Lucide Icons initialization
    lucide.createIcons();

    // Application state
    const state = {
        currentView: 'dashboard',
        theme: 'dark',
        wellnessScore: 84,
        vitals: {
            heartRate: 72,
            systolic: 120,
            diastolic: 80,
            sleep: 7.8,
            oxygen: 98
        },
        doctors: [
            {
                id: 'sarah',
                name: 'Dr. Sarah Jenkins',
                specialty: 'Cardiology',
                specKey: 'cardiology',
                avatar: 'assets/doctor_female.png',
                rating: 4.9,
                reviews: 124,
                experience: '12 years',
                hospital: 'Metro General Hospital',
                price: '$120',
                availability: 'Today, 3:30 PM'
            },
            {
                id: 'robert',
                name: 'Dr. Robert Chen',
                specialty: 'Neurology',
                specKey: 'neurology',
                avatar: 'assets/doctor_male.png',
                rating: 4.8,
                reviews: 98,
                experience: '10 years',
                hospital: 'Apex Neurological Center',
                price: '$150',
                availability: 'Tomorrow, 10:00 AM'
            },
            {
                id: 'emily',
                name: 'Dr. Emily Stone',
                specialty: 'Pediatrics',
                specKey: 'pediatrics',
                avatar: 'assets/doctor_female.png',
                rating: 4.9,
                reviews: 112,
                experience: '8 years',
                hospital: 'St. Jude Pediatrics',
                price: '$110',
                availability: 'June 8, 2:00 PM'
            },
            {
                id: 'marcus',
                name: 'Dr. Marcus Vance',
                specialty: 'General Practice',
                specKey: 'general',
                avatar: 'assets/doctor_male.png',
                rating: 4.7,
                reviews: 85,
                experience: '15 years',
                hospital: 'CareFirst Clinic',
                price: '$90',
                availability: 'Today, 5:00 PM'
            }
        ],
        appointments: [
            {
                id: 'sarah',
                doctorName: 'Dr. Sarah Jenkins',
                doctorSpec: 'Cardiology Specialist',
                doctorAvatar: 'assets/doctor_female.png',
                time: 'Today, 3:30 PM (Telehealth)'
            }
        ],
        vaultFiles: [
            {
                id: 'f1',
                name: 'blood_test_result_june.pdf',
                type: 'pdf',
                category: 'Lab Results',
                date: 'June 3, 2026',
                size: '1.2 MB'
            },
            {
                id: 'f2',
                name: 'cardiac_checkup_summary.pdf',
                type: 'pdf',
                category: 'Cardiology Rx',
                date: 'May 20, 2026',
                size: '840 KB'
            },
            {
                id: 'f3',
                name: 'allergy_report_2026.png',
                type: 'image',
                category: 'Lab Results',
                date: 'April 14, 2026',
                size: '3.1 MB'
            }
        ],
        activeBookingDoctor: null,
        selectedBookingDate: null,
        selectedBookingSlot: null,
        activeConsultDoctor: 'sarah',
        callDurationTimer: null,
        callSeconds: 0,
        isMicMuted: false,
        isCamOff: false
    };

    // DOM Elements
    const elements = {
        sidebarLinks: {
            dash: document.getElementById('link-dash'),
            booking: document.getElementById('link-booking'),
            consult: document.getElementById('link-consult'),
            vault: document.getElementById('link-vault')
        },
        sidebarItems: {
            dash: document.getElementById('menu-dash'),
            booking: document.getElementById('menu-booking'),
            consult: document.getElementById('menu-consult'),
            vault: document.getElementById('menu-vault')
        },
        views: {
            dashboard: document.getElementById('view-dashboard'),
            booking: document.getElementById('view-booking'),
            consult: document.getElementById('view-consult'),
            vault: document.getElementById('view-vault')
        },
        pageTitle: document.getElementById('page-h1-title'),
        pageSubtitle: document.getElementById('page-subtitle'),
        themeToggle: document.getElementById('theme-toggle'),
        themeIconSun: document.getElementById('theme-icon-sun'),
        themeIconMoon: document.getElementById('theme-icon-moon'),
        btnLogVital: document.getElementById('btn-log-vital'),
        toastContainer: document.getElementById('toast-container'),
        
        // Vitals
        vitalHeartVal: document.getElementById('vital-heart-val'),
        vitalPressureVal: document.getElementById('vital-pressure-val'),
        vitalSleepVal: document.getElementById('vital-sleep-val'),
        vitalOxygenVal: document.getElementById('vital-oxygen-val'),
        wellnessRing: document.getElementById('wellness-ring'),
        wellnessScoreNum: document.getElementById('wellness-score-num'),
        wellnessFeedback: document.getElementById('wellness-feedback-text'),
        
        // Doctor Booking
        doctorsContainer: document.getElementById('doctors-container'),
        doctorSearchInput: document.getElementById('doctor-search-input'),
        filterTags: document.querySelectorAll('.filter-tag'),
        
        // Booking Modal
        bookingModalOverlay: document.getElementById('booking-modal-overlay'),
        btnCloseBookingModal: document.getElementById('btn-close-booking-modal'),
        btnCancelBooking: document.getElementById('btn-cancel-booking'),
        btnConfirmBooking: document.getElementById('btn-confirm-booking'),
        modalDoctorAvatar: document.getElementById('modal-doctor-avatar'),
        modalDoctorName: document.getElementById('modal-doctor-name'),
        modalDoctorSpec: document.getElementById('modal-doctor-spec'),
        calendarGrid: document.getElementById('calendar-grid-days'),
        calendarMonthLabel: document.getElementById('calendar-month-label'),
        slotsGrid: document.getElementById('slots-grid-container'),
        btnCalPrev: document.getElementById('btn-cal-prev'),
        btnCalNext: document.getElementById('btn-cal-next'),
        
        // Dashboard Appointments
        dashAppointmentsList: document.getElementById('dashboard-appointments-list'),
        btnStartImmediateConsult: document.getElementById('btn-start-immediate-consult'),
        viewAllAppointments: document.getElementById('view-all-appointments'),
        
        // Consult Console
        chatActiveDoctorAvatar: document.getElementById('chat-active-doctor-avatar'),
        chatActiveDoctorName: document.getElementById('chat-active-doctor-name'),
        chatMessagesContainer: document.getElementById('chat-messages-container'),
        chatMsgInput: document.getElementById('chat-msg-input'),
        btnSendChat: document.getElementById('btn-send-chat'),
        btnToggleVideo: document.getElementById('btn-toggle-video'),
        videoConnectingView: document.getElementById('video-connecting-view'),
        doctorVideoFeed: document.getElementById('doctor-video-feed'),
        doctorVideoPlaceholder: document.getElementById('doctor-video-placeholder'),
        patientVideoFeed: document.getElementById('patient-video-feed'),
        callTimerBadge: document.getElementById('call-timer-badge'),
        btnVideoMuteMic: document.getElementById('btn-video-mute-mic'),
        btnVideoToggleCam: document.getElementById('btn-video-toggle-cam'),
        btnVideoHangup: document.getElementById('btn-video-hangup'),
        iconMicOn: document.getElementById('icon-mic-on'),
        iconMicOff: document.getElementById('icon-mic-off'),
        iconCamOn: document.getElementById('icon-cam-on'),
        iconCamOff: document.getElementById('icon-cam-off'),
        
        // Health Vault
        vaultFilesTbody: document.getElementById('vault-files-tbody'),
        fileDropzone: document.getElementById('file-dropzone'),
        hiddenFileInput: document.getElementById('hidden-file-input'),
        btnTriggerUpload: document.getElementById('btn-trigger-upload')
    };

    // ==========================================================================
    // NAVIGATION & VIEW HANDLING
    // ==========================================================================
    
    function switchView(viewName) {
        state.currentView = viewName;
        
        // Toggle view divs
        Object.keys(elements.views).forEach(key => {
            if (key === viewName) {
                elements.views[key].style.display = 'block';
            } else {
                elements.views[key].style.display = 'none';
            }
        });
        
        // Update sidebar items active state
        Object.keys(elements.sidebarItems).forEach(key => {
            if (key === viewName) {
                elements.sidebarItems[key].classList.add('active');
            } else {
                elements.sidebarItems[key].classList.remove('active');
            }
        });
        
        // Dynamic Headers
        switch(viewName) {
            case 'dashboard':
                elements.pageTitle.textContent = "Patient Dashboard";
                elements.pageSubtitle.textContent = "Welcome back, Tanvir. Here is a summary of your vitals and care schedule.";
                break;
            case 'booking':
                elements.pageTitle.textContent = "Doctor Directory";
                elements.pageSubtitle.textContent = "Search and book online consultations with top medical specialists.";
                renderDoctorsList();
                break;
            case 'consult':
                elements.pageTitle.textContent = "Telehealth Console";
                elements.pageSubtitle.textContent = "Secure, end-to-end encrypted virtual doctor consultations.";
                setupConsultChannel();
                break;
            case 'vault':
                elements.pageTitle.textContent = "Document Vault";
                elements.pageSubtitle.textContent = "Manage and share your digital medical records securely.";
                renderVaultFiles();
                break;
        }
        
        window.scrollTo(0, 0);
    }

    // Bind sidebar clicks
    Object.keys(elements.sidebarLinks).forEach(key => {
        elements.sidebarLinks[key].addEventListener('click', (e) => {
            e.preventDefault();
            switchView(key);
        });
    });

    // Dash actions
    elements.viewAllAppointments.addEventListener('click', (e) => {
        e.preventDefault();
        switchView('booking');
    });
    
    elements.btnStartImmediateConsult.addEventListener('click', () => {
        switchView('consult');
        startConsultationCall();
    });

    // ==========================================================================
    // TOAST NOTIFICATIONS
    // ==========================================================================
    
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        let iconName = 'check-circle';
        if (type === 'info') iconName = 'info';
        if (type === 'warning') iconName = 'alert-triangle';
        
        toast.innerHTML = `
            <i data-lucide="${iconName}"></i>
            <span>${message}</span>
        `;
        
        elements.toastContainer.appendChild(toast);
        lucide.createIcons(); // refresh icons
        
        // Slide out and remove
        setTimeout(() => {
            toast.classList.add('removing');
            toast.addEventListener('transitionend', () => {
                toast.remove();
            });
        }, 3500);
    }

    // ==========================================================================
    // THEME SWITCHER
    // ==========================================================================
    
    elements.themeToggle.addEventListener('click', () => {
        if (state.theme === 'dark') {
            document.body.classList.add('light-theme');
            elements.themeIconSun.style.display = 'none';
            elements.themeIconMoon.style.display = 'block';
            state.theme = 'light';
            showToast("Switched to Light Theme", "info");
        } else {
            document.body.classList.remove('light-theme');
            elements.themeIconSun.style.display = 'block';
            elements.themeIconMoon.style.display = 'none';
            state.theme = 'dark';
            showToast("Switched to Dark Theme", "info");
        }
    });

    // ==========================================================================
    // VITALS LOGGER & DYNAMICS
    // ==========================================================================
    
    // Initial Progress ring rendering
    function updateWellnessRing(score) {
        const radius = 68;
        const circumference = 2 * Math.PI * radius; // ~427.25
        elements.wellnessRing.style.strokeDasharray = `${circumference} ${circumference}`;
        
        const offset = circumference - (score / 100) * circumference;
        elements.wellnessRing.style.strokeDashoffset = offset;
        elements.wellnessScoreNum.textContent = score;
        
        // Update feedback text based on score
        if (score >= 90) {
            elements.wellnessFeedback.textContent = '"Fantastic job! All vital thresholds are highly optimal, activity targets hit, and sleep patterns look excellent."';
        } else if (score >= 75) {
            elements.wellnessFeedback.textContent = '"Good overall health metrics. Try increasing your hydration or logging steps to hit the next wellness score tier!"';
        } else {
            elements.wellnessFeedback.textContent = '"Vitals are stable but check daily activities. Keeping up with hydration and getting a solid 8 hours of sleep will help raise your index."';
        }
    }
    
    updateWellnessRing(state.wellnessScore);

    // Live fluctuating telemetry simulation
    setInterval(() => {
        if (state.currentView === 'dashboard') {
            // Heart rate fluctuation
            const hrChange = Math.floor(Math.random() * 3) - 1; // -1, 0, or +1
            state.vitals.heartRate = Math.max(60, Math.min(100, state.vitals.heartRate + hrChange));
            elements.vitalHeartVal.innerHTML = `${state.vitals.heartRate} <span style="font-size: 1rem; font-weight: 500;">bpm</span>`;
            
            // O2 fluctuation
            if (Math.random() > 0.8) {
                const o2Change = Math.random() > 0.5 ? 1 : -1;
                state.vitals.oxygen = Math.max(95, Math.min(100, state.vitals.oxygen + o2Change));
                elements.vitalOxygenVal.innerHTML = `${state.vitals.oxygen} <span style="font-size: 1rem; font-weight: 500;">%</span>`;
            }
        }
    }, 4000);

    // Logging vital trigger
    elements.btnLogVital.addEventListener('click', () => {
        const vitalType = prompt(
            "Select vital metric to log:\n" +
            "1. Heart Rate (bpm)\n" +
            "2. Blood Pressure (systolic/diastolic)\n" +
            "3. Sleep Hours\n" +
            "4. Oxygen Level (SpO2 %)"
        );

        if (!vitalType) return;

        switch (vitalType.trim()) {
            case '1':
                const hr = parseInt(prompt("Enter Heart Rate (bpm):", state.vitals.heartRate));
                if (hr && hr > 30 && hr < 220) {
                    state.vitals.heartRate = hr;
                    elements.vitalHeartVal.innerHTML = `${hr} <span style="font-size: 1rem; font-weight: 500;">bpm</span>`;
                    showToast(`Logged Heart Rate: ${hr} bpm`, "success");
                    adjustWellnessScore(2);
                } else {
                    showToast("Invalid heart rate value", "warning");
                }
                break;
            case '2':
                const bp = prompt("Enter Blood Pressure (mmHg format e.g. 120/80):", `${state.vitals.systolic}/${state.vitals.diastolic}`);
                if (bp && bp.includes('/')) {
                    const parts = bp.split('/');
                    const sys = parseInt(parts[0]);
                    const dia = parseInt(parts[1]);
                    if (sys > 70 && sys < 200 && dia > 40 && dia < 130) {
                        state.vitals.systolic = sys;
                        state.vitals.diastolic = dia;
                        elements.vitalPressureVal.innerHTML = `${sys}/${dia} <span style="font-size: 1.0rem; font-weight: 500;">mmHg</span>`;
                        showToast(`Logged Blood Pressure: ${sys}/${dia} mmHg`, "success");
                        adjustWellnessScore(3);
                    } else {
                        showToast("Values outside of safe boundaries", "warning");
                    }
                } else {
                    showToast("Format must be Systolic/Diastolic", "warning");
                }
                break;
            case '3':
                const hrs = parseFloat(prompt("Enter Sleep Hours:", state.vitals.sleep));
                if (hrs && hrs >= 0 && hrs <= 24) {
                    state.vitals.sleep = hrs;
                    elements.vitalSleepVal.innerHTML = `${hrs} <span style="font-size: 1rem; font-weight: 500;">hrs</span>`;
                    showToast(`Logged Sleep: ${hrs} hours`, "success");
                    adjustWellnessScore(4);
                } else {
                    showToast("Invalid hours", "warning");
                }
                break;
            case '4':
                const ox = parseInt(prompt("Enter Oxygen Level (SpO2 %):", state.vitals.oxygen));
                if (ox && ox >= 50 && ox <= 100) {
                    state.vitals.oxygen = ox;
                    elements.vitalOxygenVal.innerHTML = `${ox} <span style="font-size: 1rem; font-weight: 500;">%</span>`;
                    showToast(`Logged Oxygen SpO2: ${ox}%`, "success");
                    adjustWellnessScore(1);
                } else {
                    showToast("Invalid percentage value", "warning");
                }
                break;
            default:
                showToast("Invalid selection option", "warning");
        }
    });

    function adjustWellnessScore(amount) {
        state.wellnessScore = Math.min(100, Math.max(50, state.wellnessScore + amount));
        updateWellnessRing(state.wellnessScore);
    }

    // ==========================================================================
    // VIEW 2: DOCTOR BOOKING SYSTEM
    // ==========================================================================
    
    let currentFilteredSpecialty = 'all';

    function renderDoctorsList() {
        elements.doctorsContainer.innerHTML = '';
        const searchVal = elements.doctorSearchInput.value.toLowerCase().trim();

        const filtered = state.doctors.filter(doc => {
            const matchesSearch = 
                doc.name.toLowerCase().includes(searchVal) || 
                doc.specialty.toLowerCase().includes(searchVal) ||
                doc.hospital.toLowerCase().includes(searchVal);
            
            const matchesTag = currentFilteredSpecialty === 'all' || doc.specKey === currentFilteredSpecialty;

            return matchesSearch && matchesTag;
        });

        if (filtered.length === 0) {
            elements.doctorsContainer.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem; color: var(--text-secondary);">
                    <i data-lucide="users" style="font-size: 2.5rem; opacity: 0.5; margin-bottom: 1rem;"></i>
                    <p>No medical specialists match your search criteria.</p>
                </div>
            `;
            lucide.createIcons();
            return;
        }

        filtered.forEach(doc => {
            const docCard = document.createElement('div');
            docCard.className = 'glass-card doctor-card';
            docCard.innerHTML = `
                <div>
                    <div class="doctor-card-top">
                        <img src="${doc.avatar}" alt="${doc.name}" class="doctor-card-avatar">
                        <div class="doctor-card-summary">
                            <span class="doctor-badge-tag">${doc.specialty}</span>
                            <h3 class="doctor-name">${doc.name}</h3>
                            <div class="doctor-rating">
                                <i data-lucide="star" style="fill: currentColor; width: 14px; height: 14px;"></i>
                                <span>${doc.rating} (${doc.reviews} reviews)</span>
                            </div>
                        </div>
                    </div>
                    <div class="doctor-card-details">
                        <div class="doctor-detail-item">
                            <i data-lucide="building-2" style="width: 16px; height: 16px;"></i>
                            <span>${doc.hospital}</span>
                        </div>
                        <div class="doctor-detail-item">
                            <i data-lucide="shield-check" style="width: 16px; height: 16px;"></i>
                            <span>${doc.experience} Experience</span>
                        </div>
                        <div class="doctor-detail-item" style="color: var(--accent-cyan);">
                            <i data-lucide="clock" style="width: 16px; height: 16px;"></i>
                            <span>Next availability: ${doc.availability}</span>
                        </div>
                    </div>
                </div>
                <div class="doctor-card-footer">
                    <div class="doctor-fee">
                        <span class="doctor-fee-val">${doc.price}</span>
                        <span class="doctor-fee-label">Consultation</span>
                    </div>
                    <button class="btn-primary btn-book-consult" data-id="${doc.id}">
                        Book Doctor
                    </button>
                </div>
            `;
            elements.doctorsContainer.appendChild(docCard);
        });

        // Re-bind click events on book buttons
        document.querySelectorAll('.btn-book-consult').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const docId = e.currentTarget.getAttribute('data-id');
                const doc = state.doctors.find(d => d.id === docId);
                openBookingModal(doc);
            });
        });

        lucide.createIcons();
    }

    // Filter tags logic
    elements.filterTags.forEach(tag => {
        tag.addEventListener('click', (e) => {
            elements.filterTags.forEach(t => t.classList.remove('active'));
            e.currentTarget.classList.add('active');
            currentFilteredSpecialty = e.currentTarget.getAttribute('data-specialty');
            renderDoctorsList();
        });
    });

    // Real-time search
    elements.doctorSearchInput.addEventListener('input', renderDoctorsList);

    // ==========================================================================
    // BOOKING MODAL & CALENDAR
    // ==========================================================================
    
    function openBookingModal(doctor) {
        state.activeBookingDoctor = doctor;
        state.selectedBookingDate = null;
        state.selectedBookingSlot = null;
        
        // Reset slots list selections
        document.querySelectorAll('.slot-item').forEach(el => el.classList.remove('selected'));
        
        elements.modalDoctorAvatar.src = doctor.avatar;
        elements.modalDoctorName.textContent = doctor.name;
        elements.modalDoctorSpec.textContent = `${doctor.specialty} Specialist`;
        
        elements.bookingModalOverlay.classList.add('active');
        elements.bookingModalOverlay.setAttribute('aria-hidden', 'false');
        
        renderCalendar();
    }

    function closeBookingModal() {
        elements.bookingModalOverlay.classList.remove('active');
        elements.bookingModalOverlay.setAttribute('aria-hidden', 'true');
        state.activeBookingDoctor = null;
    }

    elements.btnCloseBookingModal.addEventListener('click', closeBookingModal);
    elements.btnCancelBooking.addEventListener('click', closeBookingModal);

    // Calendar month generation (June 2026 simulation)
    function renderCalendar() {
        elements.calendarGrid.innerHTML = '';
        
        // Calendar headers
        const dayHeaders = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
        dayHeaders.forEach(day => {
            const hCell = document.createElement('div');
            hCell.className = 'calendar-day-header';
            hCell.textContent = day;
            elements.calendarGrid.appendChild(hCell);
        });

        // June 2026 starts on a Monday (1 padding box on Sunday)
        const emptyPad = document.createElement('div');
        emptyPad.className = 'calendar-day-cell disabled';
        elements.calendarGrid.appendChild(emptyPad);

        // Render days 1 to 30
        for (let day = 1; day <= 30; day++) {
            const dayCell = document.createElement('div');
            dayCell.className = 'calendar-day-cell';
            dayCell.textContent = day;
            
            // Check if date is in past relative to "June 5" current local time
            if (day < 5) {
                dayCell.classList.add('disabled');
            } else {
                // Determine day of week to disable weekends (e.g. June 6 and 7 are Saturday/Sunday)
                // Sunday pad is offset 1. Formula for day of week: (day + 0) % 7.
                // 1 = Monday, 6 = Saturday, 0 = Sunday
                const dayOfWeek = (day) % 7;
                if (dayOfWeek === 6 || dayOfWeek === 0) {
                    dayCell.classList.add('disabled');
                    dayCell.title = "Weekend - Closed";
                } else {
                    dayCell.addEventListener('click', (e) => {
                        document.querySelectorAll('.calendar-day-cell').forEach(c => c.classList.remove('selected'));
                        e.currentTarget.classList.add('selected');
                        state.selectedBookingDate = `June ${day}, 2026`;
                    });
                }
            }

            elements.calendarGrid.appendChild(dayCell);
        }
    }

    // Time Slot Select
    document.querySelectorAll('.slot-item').forEach(slot => {
        slot.addEventListener('click', (e) => {
            document.querySelectorAll('.slot-item').forEach(s => s.classList.remove('selected'));
            e.currentTarget.classList.add('selected');
            state.selectedBookingSlot = e.currentTarget.getAttribute('data-time');
        });
    });

    // Confirm booking
    elements.btnConfirmBooking.addEventListener('click', () => {
        if (!state.selectedBookingDate) {
            showToast("Please choose a date from the calendar", "warning");
            return;
        }
        if (!state.selectedBookingSlot) {
            showToast("Please select a timing slot", "warning");
            return;
        }

        const doc = state.activeBookingDoctor;
        const newAppt = {
            id: doc.id + '_' + Date.now(),
            doctorName: doc.name,
            doctorSpec: `${doc.specialty} Specialist`,
            doctorAvatar: doc.avatar,
            time: `${state.selectedBookingDate} at ${state.selectedBookingSlot} (Telehealth)`
        };

        state.appointments.unshift(newAppt);
        renderAppointments();
        closeBookingModal();
        adjustWellnessScore(5); // proactive health tracking bonus!
        showToast(`Consultation successfully booked with ${doc.name}!`, "success");
        
        // Switch to dashboard to see it
        setTimeout(() => {
            switchView('dashboard');
        }, 800);
    });

    // ==========================================================================
    // APPOINTMENTS LIST RENDER
    // ==========================================================================
    
    function renderAppointments() {
        elements.dashAppointmentsList.innerHTML = '';

        if (state.appointments.length === 0) {
            elements.dashAppointmentsList.innerHTML = `
                <div class="no-appointments">
                    <i data-lucide="calendar-x" aria-hidden="true"></i>
                    <p>No upcoming doctor appointments scheduled.</p>
                </div>
            `;
            lucide.createIcons();
            return;
        }

        state.appointments.forEach(appt => {
            const apptCard = document.createElement('div');
            apptCard.className = 'appointment-card';
            apptCard.id = `appt_${appt.id}`;
            apptCard.innerHTML = `
                <div class="appointment-doctor-info">
                    <img src="${appt.doctorAvatar}" alt="${appt.doctorName} picture" class="doctor-avatar-circle">
                    <div class="appointment-meta">
                        <span class="appointment-doctor-name">${appt.doctorName}</span>
                        <span class="appointment-doctor-spec">${appt.doctorSpec}</span>
                        <span class="appointment-time-badge">
                            <i data-lucide="clock"></i> ${appt.time}
                        </span>
                    </div>
                </div>
                <div class="appointment-actions">
                    <button class="btn-primary btn-join-call" data-doctor="${appt.doctorName}" data-avatar="${appt.doctorAvatar}">Join Call</button>
                    <button class="btn-icon btn-appt-cancel" data-id="${appt.id}" title="Cancel Appointment">
                        <i data-lucide="x"></i>
                    </button>
                </div>
            `;
            elements.dashAppointmentsList.appendChild(apptCard);
        });

        // Bind joins
        document.querySelectorAll('.btn-join-call').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const docName = e.currentTarget.getAttribute('data-doctor');
                const docAvatar = e.currentTarget.getAttribute('data-avatar');
                
                // Set consult active doctor
                elements.chatActiveDoctorName.textContent = docName;
                elements.chatActiveDoctorAvatar.src = docAvatar;
                
                switchView('consult');
                startConsultationCall();
            });
        });

        // Bind cancels
        document.querySelectorAll('.btn-appt-cancel').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const apptId = e.currentTarget.getAttribute('data-id');
                const confirmCancel = confirm("Are you sure you want to cancel this scheduled consultation?");
                if (confirmCancel) {
                    state.appointments = state.appointments.filter(a => a.id !== apptId);
                    renderAppointments();
                    showToast("Appointment successfully cancelled", "info");
                    adjustWellnessScore(-2);
                }
            });
        });

        lucide.createIcons();
    }

    renderAppointments();

    // ==========================================================================
    // VIEW 3: TELEHEALTH CONSULTATION CONSOLE
    // ==========================================================================
    
    function setupConsultChannel() {
        // Reset call screen back to static if no call is active
        if (!state.callDurationTimer) {
            elements.callTimerBadge.textContent = "00:00";
            elements.doctorVideoPlaceholder.style.display = 'block';
            elements.doctorVideoPlaceholder.style.opacity = '0.35';
        }
    }

    function startConsultationCall() {
        // Switch layout to call mode
        elements.doctorVideoPlaceholder.style.display = 'none';
        elements.videoConnectingView.style.display = 'flex';
        
        elements.btnVideoMuteMic.classList.remove('active');
        elements.btnVideoToggleCam.classList.remove('active');
        state.isMicMuted = false;
        state.isCamOff = false;
        
        elements.iconMicOn.style.display = 'block';
        elements.iconMicOff.style.display = 'none';
        elements.iconCamOn.style.display = 'block';
        elements.iconCamOff.style.display = 'none';
        
        elements.patientVideoFeed.innerHTML = '<i data-lucide="user"></i>';
        lucide.createIcons();

        showToast("Initiating secure connection...", "info");

        // Wait 2.5s for mock connection
        setTimeout(() => {
            elements.videoConnectingView.style.display = 'none';
            elements.doctorVideoPlaceholder.style.display = 'block';
            elements.doctorVideoPlaceholder.style.opacity = '1.0';
            
            // Set doctor image feed
            const activeDoctorName = elements.chatActiveDoctorName.textContent;
            const docObj = state.doctors.find(d => d.name === activeDoctorName);
            if (docObj) {
                elements.doctorVideoPlaceholder.src = docObj.avatar;
            }

            // Start timer
            state.callSeconds = 0;
            elements.callTimerBadge.textContent = "00:00";
            
            if (state.callDurationTimer) clearInterval(state.callDurationTimer);
            
            state.callDurationTimer = setInterval(() => {
                state.callSeconds++;
                const mins = String(Math.floor(state.callSeconds / 60)).padStart(2, '0');
                const secs = String(state.callSeconds % 60).padStart(2, '0');
                elements.callTimerBadge.textContent = `${mins}:${secs}`;
            }, 1000);

            showToast("Video session connected successfully", "success");
            
            // Add initial system alert in chat
            addChatBubble("Secure medical call started.", "system");
        }, 2500);
    }

    function endConsultationCall() {
        if (!state.callDurationTimer) return;

        clearInterval(state.callDurationTimer);
        state.callDurationTimer = null;

        const mins = String(Math.floor(state.callSeconds / 60)).padStart(2, '0');
        const secs = String(state.callSeconds % 60).padStart(2, '0');
        const finalTime = `${mins}:${secs}`;

        elements.callTimerBadge.textContent = "00:00";
        elements.doctorVideoPlaceholder.style.display = 'block';
        elements.doctorVideoPlaceholder.style.opacity = '0.35';
        elements.videoConnectingView.style.display = 'none';
        
        showToast(`Call ended. Duration: ${finalTime}`, "info");
        addChatBubble(`Secure medical call ended. Duration: ${finalTime}`, "system");

        // Automatically drop a new Consultation Report PDF into the health record vault!
        const reportName = `Consult_Summary_${elements.chatActiveDoctorName.textContent.replace('Dr. ', '').replace(' ', '_')}.pdf`;
        const newFile = {
            id: 'auto_' + Date.now(),
            name: reportName,
            type: 'pdf',
            category: 'Lab Results',
            date: 'June 5, 2026',
            size: '240 KB'
        };
        state.vaultFiles.unshift(newFile);
        showToast("Consultation report generated and saved to your Health Vault.", "success");
    }

    elements.btnVideoHangup.addEventListener('click', endConsultationCall);

    // Audio/Video controls
    elements.btnVideoMuteMic.addEventListener('click', () => {
        state.isMicMuted = !state.isMicMuted;
        if (state.isMicMuted) {
            elements.btnVideoMuteMic.classList.add('active');
            elements.iconMicOn.style.display = 'none';
            elements.iconMicOff.style.display = 'block';
            showToast("Microphone muted", "warning");
        } else {
            elements.btnVideoMuteMic.classList.remove('active');
            elements.iconMicOn.style.display = 'block';
            elements.iconMicOff.style.display = 'none';
            showToast("Microphone active", "info");
        }
    });

    elements.btnVideoToggleCam.addEventListener('click', () => {
        state.isCamOff = !state.isCamOff;
        if (state.isCamOff) {
            elements.btnVideoToggleCam.classList.add('active');
            elements.iconCamOn.style.display = 'none';
            elements.iconCamOff.style.display = 'block';
            elements.patientVideoFeed.style.opacity = '0';
            showToast("Camera disabled", "warning");
        } else {
            elements.btnVideoToggleCam.classList.remove('active');
            elements.iconCamOn.style.display = 'block';
            elements.iconCamOff.style.display = 'none';
            elements.patientVideoFeed.style.opacity = '1';
            showToast("Camera active", "info");
        }
    });

    elements.btnToggleVideo.addEventListener('click', () => {
        startConsultationCall();
    });

    // Chat logic
    function addChatBubble(text, sender = 'user') {
        const bubble = document.createElement('div');
        
        if (sender === 'system') {
            bubble.className = 'message-bubble doctor';
            bubble.style.background = 'rgba(6, 182, 212, 0.05)';
            bubble.style.borderColor = 'rgba(6, 182, 212, 0.15)';
            bubble.style.color = 'var(--accent-cyan)';
            bubble.style.alignSelf = 'center';
            bubble.style.maxWidth = '90%';
            bubble.innerHTML = `<strong>System Alert:</strong> ${text}`;
        } else {
            bubble.className = `message-bubble ${sender}`;
            const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            bubble.innerHTML = `
                ${text}
                <div class="message-time">${timeStr}</div>
            `;
        }
        
        elements.chatMessagesContainer.appendChild(bubble);
        elements.chatMessagesContainer.scrollTop = elements.chatMessagesContainer.scrollHeight;
    }

    function handleSendChatMessage() {
        const text = elements.chatMsgInput.value.trim();
        if (!text) return;

        addChatBubble(text, 'user');
        elements.chatMsgInput.value = '';

        // Play doctor typing animation
        const typingBubble = document.createElement('div');
        typingBubble.className = 'typing-bubble';
        typingBubble.innerHTML = `
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        `;
        elements.chatMessagesContainer.appendChild(typingBubble);
        elements.chatMessagesContainer.scrollTop = elements.chatMessagesContainer.scrollHeight;

        // Auto answer logic
        setTimeout(() => {
            typingBubble.remove();
            
            let replyText = "Understood. Let me note that down in your logs. Is there anything else you want to check?";
            const lowText = text.toLowerCase();
            
            if (lowText.includes('pain') || lowText.includes('headache') || lowText.includes('hurt')) {
                replyText = "I see. Persistent pain should be monitored. I recommend taking your prescribed pain relief and keeping activity minimal. Let me know if it gets worse.";
            } else if (lowText.includes('pill') || lowText.includes('medicine') || lowText.includes('prescribe') || lowText.includes('prescription')) {
                replyText = "I can issue a refill summary for your medication. I've sent the request to the pharmacy panel, and it will show up under your Health Vault records shortly.";
            } else if (lowText.includes('appointment') || lowText.includes('schedule') || lowText.includes('book')) {
                replyText = "You can schedule another follow-up directly through the 'Book Doctor' tab in the sidebar. I'll receive it instantly.";
            } else if (lowText.includes('thanks') || lowText.includes('thank you') || lowText.includes('ok')) {
                replyText = "You're very welcome, Tanvir! Keep tracking your stats, and let's touch base next week. Stay healthy!";
            } else if (lowText.includes('hello') || lowText.includes('hi')) {
                replyText = "Hello Tanvir. Hope you are feeling fine today. Let me know if you have any questions regarding your diagnostics.";
            }

            addChatBubble(replyText, 'doctor');
        }, 1800);
    }

    elements.btnSendChat.addEventListener('click', handleSendChatMessage);
    elements.chatMsgInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleSendChatMessage();
    });

    // ==========================================================================
    // VIEW 4: HEALTH RECORD VAULT
    // ==========================================================================
    
    function renderVaultFiles() {
        elements.vaultFilesTbody.innerHTML = '';

        if (state.vaultFiles.length === 0) {
            elements.vaultFilesTbody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; padding: 3rem; color: var(--text-secondary);">
                        No health documents uploaded yet.
                    </td>
                </tr>
            `;
            return;
        }

        state.vaultFiles.forEach(file => {
            const tr = document.createElement('tr');
            tr.id = `file_row_${file.id}`;
            
            const fileIcon = file.type === 'pdf' ? 'file-text' : 'image';
            const catClass = file.category.includes('Rx') ? 'rx' : 'result';
            
            tr.innerHTML = `
                <td>
                    <div class="file-name-cell ${file.type}">
                        <div class="file-icon-box">
                            <i data-lucide="${fileIcon}"></i>
                        </div>
                        <span>${file.name}</span>
                    </div>
                </td>
                <td>
                    <span class="file-tag ${catClass}">${file.category}</span>
                </td>
                <td style="color: var(--text-secondary);">${file.date}</td>
                <td style="color: var(--text-secondary);">${file.size}</td>
                <td style="text-align: right;">
                    <div style="display: inline-flex; gap: 0.5rem; justify-content: flex-end;">
                        <button class="btn-icon btn-file-download" data-name="${file.name}" title="Download Document">
                            <i data-lucide="download"></i>
                        </button>
                        <button class="btn-icon btn-file-delete" data-id="${file.id}" title="Delete Document">
                            <i data-lucide="trash-2" style="color: var(--accent-rose);"></i>
                        </button>
                    </div>
                </td>
            `;
            elements.vaultFilesTbody.appendChild(tr);
        });

        // Bind download actions
        document.querySelectorAll('.btn-file-download').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const filename = e.currentTarget.getAttribute('data-name');
                showToast(`Downloading file: ${filename}...`, "success");
            });
        });

        // Bind delete actions
        document.querySelectorAll('.btn-file-delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const fileId = e.currentTarget.getAttribute('data-id');
                const confirmDelete = confirm("Are you sure you want to delete this medical file? This cannot be undone.");
                if (confirmDelete) {
                    state.vaultFiles = state.vaultFiles.filter(f => f.id !== fileId);
                    renderVaultFiles();
                    showToast("Document successfully deleted from Vault", "info");
                }
            });
        });

        lucide.createIcons();
    }

    // Dropzone logic
    elements.fileDropzone.addEventListener('click', () => {
        elements.hiddenFileInput.click();
    });

    elements.btnTriggerUpload.addEventListener('click', () => {
        elements.hiddenFileInput.click();
    });

    elements.hiddenFileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        uploadMockFile(file.name, file.size);
    });

    // Handle drag-and-drop
    elements.fileDropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        elements.fileDropzone.style.borderColor = 'var(--accent-cyan)';
    });

    elements.fileDropzone.addEventListener('dragleave', () => {
        elements.fileDropzone.style.borderColor = 'var(--border-glass-active)';
    });

    elements.fileDropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        elements.fileDropzone.style.borderColor = 'var(--border-glass-active)';
        
        const file = e.dataTransfer.files[0];
        if (file) {
            uploadMockFile(file.name, file.size);
        }
    });

    function uploadMockFile(name, sizeInBytes) {
        showToast("Uploading document...", "info");

        // Format size
        let sizeStr = "240 KB";
        if (sizeInBytes > 1024 * 1024) {
            sizeStr = (sizeInBytes / (1024 * 1024)).toFixed(1) + " MB";
        } else if (sizeInBytes > 0) {
            sizeStr = (sizeInBytes / 1024).toFixed(0) + " KB";
        }

        // Simulating upload time 1.5s
        setTimeout(() => {
            const ext = name.split('.').pop().toLowerCase();
            const type = (ext === 'png' || ext === 'jpg' || ext === 'jpeg') ? 'image' : 'pdf';
            
            const newFile = {
                id: 'upl_' + Date.now(),
                name: name,
                type: type,
                category: 'Lab Results',
                date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
                size: sizeStr
            };

            state.vaultFiles.unshift(newFile);
            renderVaultFiles();
            showToast("Document uploaded securely to Health Vault", "success");
            adjustWellnessScore(1); // active logging wellness bonus
        }, 1500);
    }

});
