// Simple auth guard

document.addEventListener("DOMContentLoaded", function() {

  if (!localStorage.getItem("netflix_current_user")) {

    window.location.href = "login.html";

  }

});

// ====================================================
// profile.js
// Handles profile selection, creation, editing and
// deletion for the StreamFlix profile page.
// ====================================================


// ====================================================
// ONLINE PROFILE IMAGES
// ====================================================

const AVATAR_IMAGES = [
    "https://api.dicebear.com/9.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4",
    "https://api.dicebear.com/9.x/avataaars/svg?seed=Aneka&backgroundColor=c0aede",
    "https://api.dicebear.com/9.x/avataaars/svg?seed=Jasper&backgroundColor=d1d4f9",
    "https://api.dicebear.com/9.x/avataaars/svg?seed=Luna&backgroundColor=ffd5dc",
    "https://api.dicebear.com/9.x/avataaars/svg?seed=Kai&backgroundColor=ffdfbf",
    "https://api.dicebear.com/9.x/avataaars/svg?seed=Nova&backgroundColor=c1f4c5",
    "https://api.dicebear.com/9.x/avataaars/svg?seed=Milo&backgroundColor=f9c1cc",
    "https://api.dicebear.com/9.x/avataaars/svg?seed=Zoe&backgroundColor=f1e0b0",
    "https://api.dicebear.com/9.x/avataaars/svg?seed=Kids&backgroundColor=ffd93d",
    "https://api.dicebear.com/9.x/avataaars/svg?seed=Guest&backgroundColor=6bcb77"
];


// ====================================================
// GLOBAL VARIABLES
// ====================================================

let currentUserEmail = null;

let users = {};

let managing = false;

let editingProfileId = null;


// ====================================================
// LOAD USER DATA
// ====================================================

function loadUserData() {

    currentUserEmail =
        localStorage.getItem(
            "netflix_current_user"
        );


    // If user is not logged in

    if (!currentUserEmail) {

        window.location.href =
            "login.html";

        return false;

    }


    // Get all users

    users = JSON.parse(
        localStorage.getItem(
            "netflix_users"
        ) || "{}"
    );


    // Check current user

    if (!users[currentUserEmail]) {

        window.location.href =
            "login.html";

        return false;

    }


    // Create profiles array

    if (!users[currentUserEmail].profiles) {

        users[currentUserEmail].profiles = [];

    }


    // Create default profiles

    if (
        users[currentUserEmail]
            .profiles.length === 0
    ) {

        createDefaultProfiles();

    }


    return true;

}


// ====================================================
// CREATE DEFAULT PROFILES
// ====================================================

function createDefaultProfiles() {

    const defaultProfiles = [

        {
            id: "user",

            name: "User",

            avatar:
                AVATAR_IMAGES[0],

            kids: false,

            color: "#7f0000",

            myList: []

        },

        {
            id: "kids",

            name: "Kids",

            avatar:
                AVATAR_IMAGES[1],

            kids: true,

            color: "#004e92",

            myList: []

        },

        {
            id: "guest",

            name: "Guest",

            avatar:
                AVATAR_IMAGES[2],

            kids: false,

            color: "#360033",

            myList: []

        }

    ];


    users[currentUserEmail].profiles =
        defaultProfiles;


    saveUserData();

}


// ====================================================
// SAVE USER DATA
// ====================================================

function saveUserData() {

    localStorage.setItem(
        "netflix_users",
        JSON.stringify(users)
    );

}


// ====================================================
// GET PROFILES
// ====================================================

function getProfiles() {

    return users[
        currentUserEmail
    ].profiles;

}


// ====================================================
// RENDER PROFILE GRID
// ====================================================

function renderProfiles() {

    const grid =
        document.getElementById(
            "profile-grid"
        );


    grid.innerHTML = "";


    const profiles =
        getProfiles();


    profiles.forEach(
        function(profile) {

            const tile =
                document.createElement(
                    "button"
                );


            tile.type = "button";

            tile.className =
                "profile-tile";


            // Profile tile HTML

            tile.innerHTML = `

                <div
                    class="profile-avatar"
                    style="background:
                        ${profile.color};"
                >

                    <img
                        src="${profile.avatar}"
                        alt="${profile.name}"
                    >


                    ${
                        profile.kids
                        ?
                        `<span
                            class="kids-badge">
                            KIDS
                        </span>`
                        :
                        ""
                    }


                    ${
                        managing
                        ?
                        `<span
                            class="edit-pencil">
                            ✎
                        </span>`
                        :
                        ""
                    }

                </div>


                <div class="profile-name">

                    ${profile.name}

                </div>

            `;


            // Profile click

            tile.addEventListener(
                "click",
                function() {

                    if (managing) {

                        openModal(
                            profile.id
                        );

                    }

                    else {

                        selectProfile(
                            profile.id
                        );

                    }

                }
            );


            grid.appendChild(
                tile
            );

        }
    );


    // ====================================================
    // ADD PROFILE TILE
    // ====================================================

    if (profiles.length < 5) {

        const addTile =
            document.createElement(
                "button"
            );


        addTile.type = "button";

        addTile.className =
            "profile-tile add-profile-tile";


        addTile.innerHTML = `

            <div
                class="profile-avatar
                       add-profile-avatar">

                <span>+</span>

            </div>


            <div class="profile-name">

                Add Profile

            </div>

        `;


        addTile.addEventListener(
            "click",
            function() {

                openModal(null);

            }
        );


        grid.appendChild(
            addTile
        );

    }

}


// ====================================================
// SELECT PROFILE
// ====================================================

function selectProfile(profileId) {

    const profile =
        getProfiles().find(
            function(item) {

                return item.id === profileId;

            }
        );


    if (!profile) {

        return;

    }


    // Save active profile

    localStorage.setItem(
        "netflix_active_profile",
        JSON.stringify(profile)
    );


    // Save simple profile information

    localStorage.setItem(
        "selectedProfile",
        profile.name
    );


    localStorage.setItem(
        "selectedAvatar",
        profile.avatar
    );


    localStorage.setItem(
        "activeProfileId",
        profile.id
    );


    // Go to movie page

    window.location.href =
        "browse.html";

}


// ====================================================
// MANAGE PROFILES
// ====================================================

function toggleManageMode() {

    managing =
        !managing;


    document.body.classList.toggle(
        "managing",
        managing
    );


    const button =
        document.getElementById(
            "manage-btn"
        );


    button.textContent =
        managing
        ? "Done"
        : "Manage Profiles";


    button.classList.toggle(
        "active",
        managing
    );


    const heading =
        document.getElementById(
            "profile-heading"
        );


    heading.textContent =
        managing
        ? "Manage Profiles"
        : "Who's watching?";


    renderProfiles();

}


// ====================================================
// OPEN MODAL
// ====================================================

function openModal(profileId) {

    editingProfileId =
        profileId;


    const modal =
        document.getElementById(
            "profile-modal"
        );


    const nameInput =
        document.getElementById(
            "profile-name"
        );


    const preview =
        document.getElementById(
            "preview-image"
        );


    const title =
        document.getElementById(
            "modal-title"
        );


    // ================= EDIT =================

    if (profileId) {

        const profile =
            getProfiles().find(
                function(item) {

                    return item.id === profileId;

                }
            );


        if (!profile) {

            return;

        }


        title.textContent =
            "Edit Profile";


        nameInput.value =
            profile.name;


        preview.src =
            profile.avatar;


        buildAvatarChoices(
            profile.avatar
        );

    }


    // ================= ADD =================

    else {

        title.textContent =
            "Create Profile";


        nameInput.value =
            "";


        preview.src =
            AVATAR_IMAGES[0];


        buildAvatarChoices(
            AVATAR_IMAGES[0]
        );

    }


    const delBtn = document.getElementById("modal-delete");
    if (delBtn) {
      delBtn.hidden = !profileId;
      delBtn.onclick = function () {
        if (profileId) deleteProfile(profileId);
      };
    }

    modal.hidden = false;
    nameInput.focus();
}


// ====================================================
// BUILD AVATAR CHOICES
// ====================================================

function buildAvatarChoices(
    selectedAvatar
) {

    const container =
        document.getElementById(
            "avatar-selection"
        );


    container.innerHTML = "";


    AVATAR_IMAGES.forEach(
        function(image) {

            const button =
                document.createElement(
                    "button"
                );


            button.type = "button";

            button.className =
                "avatar-option";


            // Create image

            const img =
                document.createElement(
                    "img"
                );


            img.src =
                image;


            img.alt =
                "Choose avatar";


            button.appendChild(
                img
            );


            // Selected avatar

            if (
                image === selectedAvatar
            ) {

                button.classList.add(
                    "selected"
                );

            }


            // Click avatar

            button.addEventListener(
                "click",
                function() {

                    document
                        .querySelectorAll(
                            ".avatar-option"
                        )
                        .forEach(
                            function(item) {

                                item.classList.remove(
                                    "selected"
                                );

                            }
                        );


                    button.classList.add(
                        "selected"
                    );


                    document.getElementById(
                        "preview-image"
                    ).src = image;

                }
            );


            container.appendChild(
                button
            );

        }
    );

}


// ====================================================
// CLOSE MODAL
// ====================================================

function closeModal() {

    document.getElementById(
        "profile-modal"
    ).hidden = true;


    editingProfileId =
        null;

}


// ====================================================
// SAVE PROFILE
// ====================================================

function saveModal() {

    const nameInput =
        document.getElementById(
            "profile-name"
        );


    const preview =
        document.getElementById(
            "preview-image"
        );


    const name =
        nameInput.value.trim();


    const avatar =
        preview.src;


    // Validate name

    if (name === "") {

        alert(
            "Please enter a profile name."
        );

        nameInput.focus();

        return;

    }


    // ====================================================
    // EDIT EXISTING PROFILE
    // ====================================================

    if (editingProfileId) {

        const profile =
            getProfiles().find(
                function(item) {

                    return item.id ===
                        editingProfileId;

                }
            );


        if (profile) {

            profile.name =
                name;

            profile.avatar =
                avatar;

        }


        saveUserData();


        renderProfiles();


        closeModal();


        return;

    }


    // ====================================================
    // CREATE NEW PROFILE
    // ====================================================

    const colors = [

        "#7f0000",

        "#0f2027",

        "#3a1c00",

        "#360033",

        "#004e92",

        "#1a4314"

    ];


    const newProfile = {

        id:
            "p" + Date.now(),

        name:
            name,

        avatar:
            avatar,

        kids:
            false,

        color:
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ],

        myList:
            []

    };


    // Add profile

    getProfiles().push(
        newProfile
    );


    // Save profiles

    saveUserData();


    // ====================================================
    // SELECT NEW PROFILE
    // ====================================================

    localStorage.setItem(
        "netflix_active_profile",
        JSON.stringify(newProfile)
    );


    localStorage.setItem(
        "selectedProfile",
        newProfile.name
    );


    localStorage.setItem(
        "selectedAvatar",
        newProfile.avatar
    );


    localStorage.setItem(
        "activeProfileId",
        newProfile.id
    );


    // Go directly to Browse

    window.location.href =
        "browse.html";

}


// ====================================================
// DELETE PROFILE
// ====================================================

function deleteProfile(profileId) {

    const profiles =
        getProfiles();


    // Keep at least one profile

    if (profiles.length <= 1) {

        alert(
            "You must keep at least one profile."
        );

        return;

    }


    const profile =
        profiles.find(
            function(item) {

                return item.id === profileId;

            }
        );


    if (!profile) {

        return;

    }


    const confirmation =
        confirm(
            "Delete the profile \"" +
            profile.name +
            "\"?"
        );


    if (!confirmation) {

        return;

    }


    const index =
        profiles.findIndex(
            function(item) {

                return item.id === profileId;

            }
        );


    if (index !== -1) {

        profiles.splice(
            index,
            1
        );

    }


    saveUserData();
    renderProfiles();
    closeModal();
}


// ====================================================
// HEADER BACK BUTTON
// ====================================================

function goBack() {

    window.history.back();

}


// ====================================================
// INITIALIZE PAGE
// ====================================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        // Load logged-in user

        if (!loadUserData()) {

            return;

        }


        // Display profiles

        renderProfiles();


        // Manage button

        const manageButton =
            document.getElementById(
                "manage-btn"
            );


        manageButton.addEventListener(
            "click",
            toggleManageMode
        );


        // Back button

        const backButton =
            document.getElementById(
                "cancel-btn"
            );


        backButton.addEventListener(
            "click",
            goBack
        );


        // Modal cancel

        document.getElementById(
            "modal-cancel"
        ).addEventListener(
            "click",
            closeModal
        );


        // Modal save

        document.getElementById(
            "modal-save"
        ).addEventListener(
            "click",
            saveModal
        );


        // Modal close

        document.getElementById(
            "modal-close"
        ).addEventListener(
            "click",
            closeModal
        );


        // Close modal by clicking outside

        document.getElementById(
            "profile-modal"
        ).addEventListener(
            "click",
            function(event) {

                if (
                    event.target.id ===
                    "profile-modal"
                ) {

                    closeModal();

                }

            }
        );

    }
);