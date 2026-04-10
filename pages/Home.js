import React, {useState, useEffect, useMemo, useRef} from "react";
    import { View, Text, StyleSheet, TouchableOpacity, ScrollView, FlatList, SafeAreaView, Alert, TextInput } from "react-native";
    import { MaterialIcons} from "@expo/vector-icons";

    const initialHistory = [
        { id: "1",  course: "Mobile Programming",    date: "2026-02-25", status: "Present" },
        { id: "2",  course: "Database Systems",      date: "2026-02-26", status: "Present" },
        { id: "3",  course: "Operating Systems",     date: "2026-02-27", status: "Absent" },
        { id: "4",  course: "Computer Networks",     date: "2026-02-28", status: "Present" },
        { id: "5",  course: "Web Programming",       date: "2026-03-01", status: "Present" },
        { id: "6",  course: "Software Engineering",  date: "2026-03-02", status: "Absent" },
        { id: "7",  course: "Artificial Intelligence",date:"2026-03-03", status: "Present" },
        { id: "8",  course: "Data Structures",       date: "2026-03-04", status: "Present" },
        { id: "9",  course: "Mobile Programming",    date: "2026-03-05", status: "Absent" },
        { id: "10", course: "Database Systems",      date: "2026-03-06", status: "Present" },
        { id: "11", course: "Operating Systems",     date: "2026-03-07", status: "Present" },
        { id: "12", course: "Computer Networks",     date: "2026-03-08", status: "Absent" },
        { id: "13", course: "Web Programming",       date: "2026-03-09", status: "Present" },
        { id: "14", course: "Software Engineering",  date: "2026-03-10", status: "Present" },
        { id: "15", course: "Artificial Intelligence",date:"2026-03-11", status: "Absent" },
        { id: "16", course: "Data Structures",       date: "2026-03-12", status: "Present" },
        { id: "17", course: "Mobile Programming",    date: "2026-03-13", status: "Present" },
        { id: "18", course: "Database Systems",      date: "2026-03-14", status: "Absent" },
        { id: "19", course: "Operating Systems",     date: "2026-03-15", status: "Present" },
        { id: "20", course: "Computer Networks",     date: "2026-03-16", status: "Present" },
        { id: "21", course: "Web Programming",       date: "2026-03-17", status: "Absent" },
        { id: "22", course: "Software Engineering",  date: "2026-03-18", status: "Present" },
        { id: "23", course: "Artificial Intelligence",date:"2026-03-19", status: "Present" },
    ];

    const Home = () => {
   
        const [historyData, setHistoryData] = useState(initialHistory);

        const [isCheckedIn, setIsCheckedIn] = useState(false);

        const [currentTime, setCurrentTime] = useState("Memuat Jam...");

        const [note, setNote] = useState("");

        const noteInputRef = useRef(null);


        const { totalPresent, totalAbsent } = useMemo(() => {
            console.log("Menghitung ulang statistik kehadiran...");
            const present = historyData.filter(item => item.status === "Present").length;
            const absent  = historyData.filter(item => item.status === "Absent").length;
            return { totalPresent: present, totalAbsent: absent };
        }, [historyData]);

        useEffect(() =>{
            const timer = setInterval(() => {
                const timeString = new Date().toLocaleTimeString('id-ID', {
                    hour: '2-digit', minute: '2-digit', second: '2-digit'
                });
                setCurrentTime(timeString)
            }, 1000);
            return() => {
                clearInterval(timer);
            }
        }, []); 


        const handelCheckIn = () => {
            if (isCheckedIn){
                Alert.alert("Perhatian", "Anda Sudah Melakukan Check In Pada Kelas Ini.");
                return;
            }

            if (note.trim() === "") {
                Alert.alert("Perhatian", "Catatan wajib diisi!");
                noteInputRef.current.focus();
                return;
            }

            const newAttendence = {
                id: Date.now().toString(), 
                course: "Mocbile Programming",
                date: new Date().toLocaleDateString('id-ID'), 
                status: "Present"
            };

            setHistoryData([newAttendence, ...historyData]);

            setIsCheckedIn(true);
            Alert.alert("Sukses", `Anda Berhasil Melakukan Check In Pada Pukul ${currentTime}` );
        };

        const renderItem = ({ item }) => (
            <View style={styles.item}>

                <View>
                    <Text style={styles.course}>{item.course}</Text>
                    <Text style={styles.date}>{item.date}</Text>
                </View>

                <View style={styles.statusRow}>
                <MaterialIcons
                    name={item.status === "Present" ? "check-circle" : "cancel"}
                    size={16}
                    color={item.status === "Present" ? "green" : "red"}
                />
                    <Text style={item.status === "Present" ? styles.present : styles.absent}>
                        {" "}{item.status}
                    </Text>
                </View>

            </View>
        );


        return (
        <SafeAreaView style={styles.container}>
            <ScrollView style={styles.container}>
                <View style={styles.headerRow}>
                    <Text style={styles.title}>Attendence App</Text>
                    {/* Tampilkan state JAM DIGITAL */}
                    <Text style={styles.clockText}>{currentTime}</Text>
                </View>

                <View style={styles.card}>
                    <View style={styles.icon}>
                    <MaterialIcons name="person" size={40} color="#555" />
                    </View>
                    <View>
                        <Text style={styles.name}>Raka Ghaisan Rabbani</Text>
                        <Text>NIM : 0320240061</Text>
                        <Text>Class : MI2A</Text>
                    </View>
                </View>

                {/* Today's Class */}
                <View style={styles.classCard}>
                    <Text style={styles.subtitle}>Today's Class</Text>
                    <Text>Mobile Programming</Text>
                    <Text>08:00 - 10:00</Text>
                    <Text>Lab 3</Text>

                {!isCheckedIn && (
                    <TextInput
                        ref={noteInputRef}
                        style={styles.inputCatatan}
                        placeholder="Tulis catatan (contoh: Hadir Lab)"
                        value={note}
                        onChangeText={setNote}
                    />
                )}

                    <TouchableOpacity 
                        style={[styles.button, isCheckedIn ? styles.buttonDisabled : styles.button]}
                        onPress={handelCheckIn}
                        disabled={isCheckedIn}
                    >
                        <Text styles={styles.buttonText}>
                            {isCheckedIn ? "CHECKED IN" : "CHECK IN"}
                        </Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.statsCard}>
                    <View style={styles.statBox}>
                        <Text style={styles.statNumber}>{totalPresent}</Text>
                        <Text style={styles.statLabel}>Total Present</Text>
                    </View>
                    <View style={styles.statBox}>
                        <Text style={[styles.statNumber, { color: 'red' }]}>
                            {totalAbsent}
                        </Text>
                        <Text style={styles.statLabel}>Total Absent</Text>
                    </View>
                </View>
                <View style={styles.classCard}>
                    <Text style={styles.subtitle}>Attendence History</Text>

                    <FlatList
                        data={historyData}
                        keyExtractor={(item) => item.id}
                        renderItem={renderItem}
                        scrollEnabled={false}
                    />
                </View>

                

                </ScrollView>
        </SafeAreaView>
        );
    };



    const styles = StyleSheet.create({
        container : {
            flex : 1,
            padding : 20,
            backgroundColor : "#f5f5f5"
        },

        title: {
            fonstSize : 24,
            fontWeight : "bold"
        },

        card: {
            flexDirection: "row",
            backgroundColor: "white",
            padding: 15,
            borderRadius: 10,
            marginBottom: 20,
        },

        icon: {
            width: 60,
            height: 60,
            borderRadius: 30,
            backgroundColor: "#eee",
            alignItems: "center",
            justifyContent: "center",
            marginRight: 15,
        },

        name: {
            fontSize: 18,
            fontWeight: "bold",
        },

        subtitle:{
            fontSize: 18,
            fontWeight: "bold",
            marginBottom: 10
        },

        button: {
            marginTop: 10,
            backgroundColor: "#007AFF",
            padding: 10,
            borderRadius: 8,
            alignItems: "center",
        },

        buttonText: {
            color: "white",
        },

        content : {
            padding : 20,
            paddingBottom : 40
        },

        item: {
            flexDirection: "row",
            justifyContent: "space-between",
            backgroundColor: "white",
            padding: 12,
            borderRadius: 8,
            marginBottom: 8,
        },

        course: {
            fontSize: 16,
        },

        date: {
            fontSize: 12,
            color: "gray",
        },

        present: {
            color: "green",
            fontWeight: "bold",
        },

        absent: {
            color: "red",
            fontWeight: "bold",
        },
        
        statusRow: {
            flexDirection: "row",
            alignItems: "center",
        },

        headerRow: {
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 10,
        },

        clockText: {
            fontSIze: 16,
            fontWeight: 'bold',
            color: '#007AFF',
            fontVariant: ['tabular-nums']
        },

        buttonActive: {
            backgroundColor : "#007AFF",
        },

        buttonDisabled: {
            backgroundColor: '#A0C4FF',
        },

        inputCatatan: {
            borderWidth: 1,
            borderColor: "#ccc",
            borderRadius: 8,
            padding: 10,
            marginTop: 10,
        },

        summaryBox: {
            marginTop: 10,
            padding: 10,
            backgroundColor: "#eee",
            borderRadius: 8,
        },

        statsCard: {
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 10,
        },

        statBox: {
            flex: 1,
            backgroundColor: "#fff",
            padding: 15,
            marginHorizontal: 5,
            borderRadius: 10,
            alignItems: "center",
        },

        statNumber: {
            fontSize: 20,
            fontWeight: "bold",
        },

        statLabel: {
            fontSize: 12,
            color: "gray",
        },
    });

    export default Home;