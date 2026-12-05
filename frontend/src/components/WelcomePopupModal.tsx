import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mic,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { isSpeechRecognitionSupported } from '../voice/speechEngine';

export function WelcomePopupModal() {
  // Never block the user with a startup popup before they say Hey / Hello Catalyst
  return null;
}

