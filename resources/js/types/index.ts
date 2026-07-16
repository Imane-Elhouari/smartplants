import { LucideIcon } from 'lucide-react';

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    url: string;
    icon?: LucideIcon | null;
    isActive?: boolean;
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    [key: string]: unknown;
}

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    is_active: boolean;
    last_login_at?: string;
    roles?: { name: string }[];
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    [key: string]: unknown;
}

export interface Plant {
    id: number;
    owner_id: number;
    name: string;
    species: string;
    description?: string;
    photo?: string;
    location: string;
    health_index: number;
    added_at: string;
    sensors?: Sensor[];
    actuators?: Actuator[];
    created_at: string;
    updated_at: string;
}

export interface SensorType {
    id: number;
    name: string;
    unit: string;
    min_value: number;
    max_value: number;
    description?: string;
    icon?: string;
    color?: string;
    is_active: boolean;
}

export interface Sensor {
    id: number;
    plant_id: number;
    sensor_type_id: number;
    name: string;
    is_active: boolean;
    sensor_type?: SensorType;
    latest_reading?: SensorReading;
    readings?: SensorReading[];
}

export interface SensorReading {
    id: number;
    sensor_id: number;
    value: number;
    recorded_at: string;
}

export interface ActuatorType {
    id: number;
    name: string;
    description?: string;
    icon?: string;
    is_active: boolean;
}

export interface Actuator {
    id: number;
    plant_id: number;
    actuator_type_id: number;
    name: string;
    description?: string;
    state: boolean;
    last_toggled_at?: string;
    actuator_type?: ActuatorType;
}

export interface PlantNotification {
    id: number;
    plant_id: number;
    sensor_id?: number;
    title: string;
    message: string;
    type: 'info' | 'warning' | 'critical';
    is_read: boolean;
    read_at?: string;
    created_at: string;
}
