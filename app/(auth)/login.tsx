import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { styles } from "@/styles/auth.styles";
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '@/constants/theme';
import { useRouter } from 'expo-router';
import { useSSO } from "@clerk/clerk-expo";

export default function login() {
    const {startSSOFlow} = useSSO()
    const router = useRouter()


    const handleGoogleSignIn = async () => {
        try {
            const {createdSessionId,setActive}=await startSSOFlow({strategy:"oauth_google"})

            if (setActive && createdSessionId){
                setActive({session:createdSessionId})
                router.replace("/(tabs)")
            }
        } catch (error) {
            console.error("OAuth error", error);
        }
    };

  return (
    <View style={styles.container}>
    {/* BRAND SECTION */}
      <View style={styles.brandSection}>
        <View style={styles.logoContainer}>
            <Image
                source={require("../../assets/images/logo-7690.png")} 
                style={{ width: 60, height: 60, resizeMode: "contain" }}
            />
        </View>
        <Text style={styles.appName} >Binh Chuan</Text>
        <Text style={styles.tagline} >Prestigious Brand - Reliable Partner</Text>
    </View>

    {/* ILLUSTRATION */}
    <View style={styles.illustrationContainer}>
        <Image
            source={require("../../assets/images/QA engineers-rafiki.png")}
            style={styles.illustration}
            resizeMode='contain'
        />

    {/* LOGIN SECTION */}
    <View style={styles.loginSection}>
        <TouchableOpacity
            style={styles.googleButton}
            onPress={handleGoogleSignIn}
            activeOpacity={0.9}
        >
            <View style={styles.googleIconContainer}>
                <Ionicons name="logo-google" size={20} color={COLORS.surface}/>
            </View>
            <Text style={styles.googleButtonText}>Continue with Google</Text>
        </TouchableOpacity>
        <Text style={styles.termsText}>By continuing, you agree to our Terms and Privacy Policy</Text>
    </View>
    
    </View>
    </View>
  )
}