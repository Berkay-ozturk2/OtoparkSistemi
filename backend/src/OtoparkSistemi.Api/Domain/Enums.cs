namespace OtoparkSistemi.Api.Domain;

/// <summary>Kullanıcı rolleri: Sürücü, Otopark Görevlisi, Yönetici.</summary>
public enum UserRole
{
    Driver,
    Operator,
    Admin
}

/// <summary>Kamera / bariyer tipi.</summary>
public enum GateType
{
    Entry,
    Exit
}

/// <summary>Bariyer kararı.</summary>
public enum GateDecision
{
    Allowed,
    Denied,
    PendingReview
}

public enum SessionStatus
{
    Active,
    Completed
}

public enum ReservationStatus
{
    PendingPayment,
    Confirmed,
    CheckedIn,
    Completed,
    Cancelled,
    Expired
}

/// <summary>
/// Görevli rezervasyon listesinin dönemi; Türkiye takvim gününe göre. Her rezervasyon tek döneme girer.
/// </summary>
public enum ReservationPeriod
{
    /// <summary>Bugüne değen (dün başlayıp bugün biten dâhil)</summary>
    Today,
    /// <summary>Yarın ve sonrasında başlayan</summary>
    Upcoming,
    /// <summary>Bugünden önce biten</summary>
    Past
}

public enum PaymentMethod
{
    Card,
    Cash
}

public enum PaymentStatus
{
    Success,
    Failed,

    /// <summary>İade edildi (ör. başlamadan iptal edilen rezervasyon); gelir raporuna girmez.</summary>
    Refunded
}

/// <summary>Operatör onay kuyruğundaki kaydın durumu.</summary>
public enum ReviewStatus
{
    Pending,
    Approved,
    Rejected
}

/// <summary>KVKK ilgili kişi talep türü.</summary>
public enum PrivacyRequestType
{
    Delete,
    Objection,
    Info
}

public enum PrivacyRequestStatus
{
    Open,
    Resolved,
    Rejected
}

/// <summary>Cep türü: normal veya engelli park yeri.</summary>
public enum SlotType
{
    Standard,
    Disabled
}

/// <summary>Engelli izni başvuru durumu.</summary>
public enum PermitStatus
{
    Pending,
    Approved,
    Rejected,
    Revoked
}

/// <summary>Engelli park yeri ihlal kaydının durumu.</summary>
public enum ViolationStatus
{
    Open,
    Resolved,
    FalseAlarm
}

/// <summary>Abonelik paketi.</summary>
public enum SubscriptionPlan
{
    Monthly,
    Yearly
}

/// <summary>Abonelik durumu. Süresi dolan Active abonelik "sona ermiş" olarak hesaplanır (ayrı durum tutulmaz).</summary>
public enum SubscriptionStatus
{
    Pending,
    Active,
    Rejected,
    Cancelled
}
