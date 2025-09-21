document.addEventListener("DOMContentLoaded", async () => {
    try {
        const response = await fetch("/api/coc");
        const data = await response.json();

        const tableContainer = document.getElementById("table-container");
        const statsContainer = document.getElementById("stats-container");

        if (!tableContainer) return;

        // Création du tableau
        const table = document.createElement("table");
        table.classList.add("data-table");

        // Création du THEAD
        const thead = document.createElement("thead");
        const headerRow = document.createElement("tr");
        Object.keys(data[0]).forEach(key => {
            const th = document.createElement("th");
            th.textContent = key;
            headerRow.appendChild(th);
        });

        // Colonnes vides pour Modifier / Supprimer
        headerRow.appendChild(document.createElement("th"));
        headerRow.appendChild(document.createElement("th"));

        thead.appendChild(headerRow);
        table.appendChild(thead);

        // Création du TBODY
        const tbody = document.createElement("tbody");

        // Lignes du tableau
        data.forEach((acc, index) => {
            const row = document.createElement("tr");

            Object.values(acc).forEach(value => {
                const td = document.createElement("td");
                td.textContent = value;
                row.appendChild(td);
            });

            // Colonne Modifier
            const editTd = document.createElement("td");
            const editBtn = document.createElement("button");
            editBtn.textContent = "📝 Modifier";
            editBtn.classList.add("btn-edit");

            editBtn.addEventListener("click", async () => {
                // Création du formulaire pop-up
                const popup = document.createElement("div");
                popup.classList.add("popup");

                popup.innerHTML = `
                    <div class="popup-content">
                        <h3>Modifier ${acc.pseudoAccount}</h3>
                        <label for="field">Choisir une colonne :</label>
                        <select id="field">
                            ${Object.keys(acc).map(key => `<option value="${key}">${key}</option>`).join("")}
                        </select>
                        <br><br>
                        <label for="newValue">Nouvelle valeur :</label>
                        <input type="text" id="newValue" placeholder="Entrer la valeur" />
                        <br><br>
                        <button id="saveBtn">Enregistrer</button>
                        <button id="cancelBtn">Annuler</button>
                    </div>
                `;

                document.body.appendChild(popup);

                popup.querySelector("#cancelBtn").addEventListener("click", () => {
                    popup.remove();
                });

                popup.querySelector("#saveBtn").addEventListener("click", async () => {
                    const field = popup.querySelector("#field").value;
                    const newValue = popup.querySelector("#newValue").value;

                    if (!newValue) {
                        alert("⚠️ Merci de saisir une valeur");
                        return;
                    }

                    try {
                        const res = await fetch(`/api/coc/${encodeURIComponent(acc.pseudoAccount)}`, {
                            method: "PUT",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ [field]: newValue })
                        });

                        if (res.ok) {
                            const result = await res.json();
                            alert(`✅ ${field} modifié pour ${acc.pseudoAccount}`);
                            location.reload();
                        } else {
                            const err = await res.json();
                            alert("Erreur API : " + err.message);
                        }
                    } catch (err) {
                        console.error("Erreur lors de la modification :", err);
                        alert("❌ Impossible de modifier l'élément (erreur réseau).");
                    }

                    popup.remove();
                });
            });

            editTd.appendChild(editBtn);
            row.appendChild(editTd);

            // Colonne Supprimer
            const deleteTd = document.createElement("td");
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "🚮 Supprimer";
            deleteBtn.classList.add("btn-delete");

            deleteBtn.addEventListener("click", () => {
                // Création du pop-up
                const popup = document.createElement("div");
                popup.classList.add("popup");

                popup.innerHTML = `
                    <div class="popup-content">
                        <h3>Supprimer ${acc.pseudoAccount} ?</h3>
                        <p>⚠️ Cette action est irréversible.</p>
                        <button id="confirmDeleteBtn">Oui, supprimer</button>
                        <button id="cancelDeleteBtn">Annuler</button>
                    </div>
                `;

                document.body.appendChild(popup);

                // Bouton Annuler
                popup.querySelector("#cancelDeleteBtn").addEventListener("click", () => {
                    popup.remove();
                });

                // Bouton Confirmer la suppression
                popup.querySelector("#confirmDeleteBtn").addEventListener("click", async () => {
                    try {
                        const res = await fetch(`/api/coc/${encodeURIComponent(acc.pseudoAccount)}`, {
                            method: "DELETE"
                        });

                        if (res.ok) {
                            const result = await res.json();
                            console.log(result.message);
                            row.remove();
                            alert(`✅ ${acc.pseudoAccount} supprimé avec succès`);
                        } else {
                            const err = await res.json();
                            alert("Erreur API : " + err.message);
                        }
                    } catch (err) {
                        console.error("Erreur lors de la suppression :", err);
                        alert("❌ Impossible de supprimer l'élément (erreur réseau).");
                    }

                    popup.remove();
                });
            });

            deleteTd.appendChild(deleteBtn);
            row.appendChild(deleteTd);

            tbody.appendChild(row);
        });

        // Ajout du tbody dans le tableau
        table.appendChild(tbody);

        // Ajout du tableau dans le conteneur
        tableContainer.appendChild(table);

        // --- Bouton Ajouter un compte ---
        const addBtn = document.createElement("button");
        addBtn.textContent = "➕ Ajouter un compte";
        addBtn.classList.add("btn-add");

        addBtn.addEventListener("click", () => {
            // Création du popup
            const popup = document.createElement("div");
            popup.classList.add("popup");

            popup.innerHTML = `
                <div class="popup-content">
                    <h3>Ajouter un nouveau compte</h3>
                    <form id="addAccountForm">
                        <label>Pseudo:</label>
                        <input type="text" name="pseudoAccount" required><br><br>

                        <label>HDV Max:</label>
                        <input type="text" name="hdvMax" required><br><br>

                        <label>HDV Actuel:</label>
                        <input type="text" name="actualHdv" required><br><br>

                        <label>MDO Max:</label>
                        <input type="text" name="mdoMax" required><br><br>

                        <label>MDO Actuel:</label>
                        <input type="text" name="actualMdo" required><br><br>

                        <label>Email:</label>
                        <input type="text" name="email" required><br><br>

                        <label>HDV Maxé:</label>
                        <select name="maxedHdv" required>
                            <option value="false">Non</option>
                            <option value="true">Oui</option>
                        </select><br><br>

                        <label>MDO Maxé:</label>
                        <select name="maxedMdo" required>
                            <option value="false">Non</option>
                            <option value="true">Oui</option>
                        </select><br><br>

                        <button type="submit">Ajouter</button>
                        <button type="button" id="cancelAddBtn">Annuler</button>
                    </form>
                </div>
            `;

            document.body.appendChild(popup);

            // Bouton Annuler
            popup.querySelector("#cancelAddBtn").addEventListener("click", () => {
                popup.remove();
            });

            // Gestion de l’envoi du formulaire
            popup.querySelector("#addAccountForm").addEventListener("submit", async (e) => {
                e.preventDefault();

                const formData = new FormData(e.target);
                const newAccount = {};
                formData.forEach((value, key) => {
                    // Conversion booleans et numbers si besoin
                    if (value === "true" || value === "false") {
                        newAccount[key] = (value === "true");
                    } else if (!isNaN(value) && value !== "") {
                        newAccount[key] = Number(value);
                    } else {
                        newAccount[key] = value;
                    }
                });

                try {
                    const res = await fetch("/api/coc", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(newAccount)
                    });

                    if (res.ok) {
                        const result = await res.json();
                        alert(result.message);
                        location.reload(); // recharge pour afficher la nouvelle ligne
                    } else {
                        const err = await res.json();
                        alert("Erreur API : " + err.message);
                    }
                } catch (err) {
                    console.error("Erreur ajout :", err);
                    alert("❌ Impossible d'ajouter le compte (erreur réseau).");
                }

                popup.remove();
            });
        });

        // Ajout du bouton après le tableau
        tableContainer.appendChild(addBtn);

        // ======= Stats (inchangé) =======
        const totalAccount = data.length;
        const accountCreated = data.filter(acc => acc.email != "/").length;
        const accountFullMax = data.filter(acc => acc.maxedHdv == "yes" && acc.maxedMdo == "yes").length;
        const accountMaxHdv = data.filter(acc => acc.maxedHdv == "yes").length;
        const accountAtMaxHdv = data.filter(acc => acc.hdvMax == acc.actualHdv).length;
        const accountMaxMdo = data.filter(acc => acc.maxedMdo == "yes").length;
        const accountAtMaxMdo = data.filter(acc => acc.mdoMax == acc.actualMdo).length;

        statsContainer.innerHTML = `
            <p>Compte crée : <progress value="${accountCreated}" max="${totalAccount}"></progress> ${accountCreated} / ${totalAccount}</p>
            <p>Compe full max : <progress value="${accountFullMax}" max="${totalAccount}"></progress> ${accountFullMax} / ${totalAccount}</p>
            <p>Compte avec Hdv max : <progress value="${accountMaxHdv}" max="${totalAccount}"></progress> ${accountMaxHdv} / ${totalAccount}</p>
            <p>Compte à sa limite d'Hdv : <progress value="${accountAtMaxHdv}" max="${totalAccount}"></progress> ${accountAtMaxHdv} / ${totalAccount}</p>
            <p>Comtpe avec Mdo max : <progress value="${accountMaxMdo}" max="${totalAccount}"></progress> ${accountMaxMdo} / ${totalAccount}</p>
            <p>Compte à sa limite de Mdo : <progress value="${accountAtMaxMdo}" max="${totalAccount}"></progress> ${accountAtMaxMdo} / ${totalAccount}</p>
        `;
    } catch (error) {
        console.error("Erreur API:", error);
    }
});
